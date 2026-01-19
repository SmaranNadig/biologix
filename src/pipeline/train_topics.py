import pandas as pd
from bertopic import BERTopic
from umap import UMAP
from hdbscan import HDBSCAN
from sklearn.feature_extraction.text import CountVectorizer
import os

def train_topic_model():
    """
    Train BERTopic model with balanced parameters.
    Targets ~15-30 meaningful topics for large datasets (3000+).
    Automatically scales down for smaller datasets.
    """
    print("Loading data...")
    df = pd.read_csv("data/synthetic_biosafety_incidents.csv")
    
    # Clean the data
    df = df.dropna(subset=['Incident_Text'])
    df = df[df['Incident_Text'].str.strip() != '']
    docs = df['Incident_Text'].tolist()
    
    print(f"Processing {len(docs)} documents...")
    
    # Calculate dynamic min_cluster_size based on dataset size
    # For 3000 docs: ~15 (targets ~20-30 topics)
    # For 100 docs: ~5 (targets ~8-15 topics)
    min_cluster = max(5, len(docs) // 200)
    print(f"  - Dynamic min_cluster_size: {min_cluster}")
    
    # UMAP for dimensionality reduction
    umap_model = UMAP(
        n_neighbors=15,
        n_components=5,
        min_dist=0.0,
        metric='cosine',
        random_state=42
    )
    
    # HDBSCAN with balanced clustering
    hdbscan_model = HDBSCAN(
        min_cluster_size=min_cluster,
        min_samples=2,              # Slightly stricter than 1
        metric='euclidean',
        cluster_selection_method='eom',
        prediction_data=True
    )
    
    # Vectorizer with stopword removal
    vectorizer_model = CountVectorizer(
        stop_words='english',
        ngram_range=(1, 2),
        min_df=2,
        max_df=0.85                 # Ignore very common words
    )
    
    print("Fitting BERTopic model...")
    
    topic_model = BERTopic(
        language="english",
        umap_model=umap_model,
        hdbscan_model=hdbscan_model,
        vectorizer_model=vectorizer_model,
        calculate_probabilities=False,
        verbose=True,
        top_n_words=10,
        nr_topics=None
    )
    
    topics, probs = topic_model.fit_transform(docs)
    
    # Get initial topic count
    topic_info = topic_model.get_topic_info()
    initial_topics = len(topic_info[topic_info['Topic'] != -1])
    
    # If too many topics, reduce them intelligently
    # Target: roughly sqrt(n_docs) topics, capped at 30
    target_topics = min(30, max(10, int(len(docs) ** 0.5 / 3)))
    
    if initial_topics > target_topics * 1.5:
        print(f"\nReducing topics from {initial_topics} to ~{target_topics}...")
        topic_model.reduce_topics(docs, nr_topics=target_topics)
        topics = topic_model.topics_
        topic_info = topic_model.get_topic_info()
    
    # Final stats
    num_topics = len(topic_info[topic_info['Topic'] != -1])
    outlier_count = sum(1 for t in topics if t == -1)
    
    print(f"\n{'='*60}")
    print(f"Final Results:")
    print(f"  - {num_topics} distinct topics")
    print(f"  - {len(docs) - outlier_count} documents assigned ({100*(len(docs)-outlier_count)/len(docs):.1f}%)")
    print(f"  - {outlier_count} outliers ({outlier_count/len(docs)*100:.1f}%)")
    print(f"{'='*60}\n")
    
    # Show top topics
    print("Top Topics:")
    for idx, row in topic_info.head(12).iterrows():
        if row['Topic'] != -1:
            name = row['Name'][:60] if len(row['Name']) > 60 else row['Name']
            print(f"  Topic {row['Topic']:2d}: {name} ({row['Count']} docs)")
    
    # Save
    print("\nSaving model...")
    if not os.path.exists("models"):
        os.makedirs("models")
    
    topic_model.save("models/bertopic_model")
    topic_info.to_csv("models/topic_info.csv", index=False)
    
    df['Topic'] = topics
    df.to_csv("models/documents_with_topics.csv", index=False)
    
    print(f"\n✓ Model saved to models/bertopic_model")
    print(f"✓ Topic info saved to models/topic_info.csv")
    
    return topic_model

if __name__ == "__main__":
    train_topic_model()