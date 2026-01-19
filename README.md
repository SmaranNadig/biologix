# 🧬 BioLogix - AI-Powered Biosafety Incident Analysis System

**Advanced NLP & Machine Learning Platform for Biosafety Incident Reporting**

![Python](https://img.shields.io/badge/Python-3.8%2B-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Table of Contents
- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)

---

## 🎯 Overview

BioLogix is an intelligent biosafety incident analysis platform that uses advanced NLP and machine learning to transform unstructured incident reports into actionable insights. The system automatically classifies incidents, extracts critical information, validates compliance, and provides data-driven recommendations.

### **Problem Statement**
Biosafety incidents in research laboratories often go unreported or poorly documented, making it difficult to identify systemic risks and prevent future accidents.

### **Our Solution**
An AI-powered platform that:
- ✅ Automatically analyzes incident narratives
- ✅ Classifies severity and root causes
- ✅ Validates BSL-pathogen compliance
- ✅ Detects emerging risk trends
- ✅ Provides WHO-grounded insights
- ✅ Generates actionable recommendations

---

## ✨ Key Features

### 🤖 **AI-Powered Analysis**
- **Severity Classification**: Automatic severity assessment (Low/Medium/High/Critical)
- **Root Cause Detection**: Identifies human error, equipment failure, procedural gaps
- **Named Entity Recognition**: Extracts pathogens, equipment, PPE, BSL levels
- **Topic Modeling**: Discovers hidden patterns using BERTopic

### 🛡️ **Smart Compliance Engine**
- BSL-Pathogen validation against knowledge base
- Automatic flagging of critical violations (e.g., Ebola in BSL-2)
- Risk assessment based on containment adequacy

### 📊 **Trend Analysis**
- Pattern detection across incident types
- Emerging risk identification
- Alert triggers for increasing incident frequencies

### 🌍 **WHO Data Grounding**
- Integration with WHO HDX disease registry
- Real-world outbreak benchmarking
- ICD-10 code validation

### 📈 **Advanced Analytics**
- Interactive dashboards with real-time metrics
- File upload for custom dataset analysis
- CSV export functionality
- Comprehensive incident reporting

---

## 🛠️ Tech Stack

### **Backend**
- **Framework**: FastAPI (Python 3.8+)
- **ML Models**: Scikit-learn (TF-IDF + Random Forest)
- **Topic Modeling**: BERTopic (BERT transformers)
- **NER**: SpaCy (Rule-based EntityRuler)
- **Data**: Pandas, NumPy

### **Frontend**
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Library**: Shadcn/UI + Tailwind CSS
- **Charts**: Recharts
- **State Management**: React Query

### **Data Sources**
- WHO Disease Outbreaks (HDX Dataset)
- WHO Disease Outbreak News (DONs)
- Synthetic biosafety incident data (8,000 records)

---

## 📦 Installation

### **Prerequisites**
- Python 3.8 or higher
- Node.js 16+ and npm
- Git

### **1. Clone Repository**
```bash
git clone https://github.com/SmaranNadig/biologix.git
cd biologix
```

### **2. Backend Setup**
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### **3. Frontend Setup**
```bash
cd frontend
npm install
cd ..
```

### **4. Generate Training Data**
```bash
# Generate 5,000 advanced synthetic incidents
python src/pipeline/generate_advanced_data.py
```
This will create `data/advanced_synthetic_incidents.csv`

### **5. Train ML Models**
```bash
# Train severity and root cause classifiers
python src/pipeline/train.py

# (Optional) Train topic model
python src/pipeline/train_topics.py
```

This will create:
- `models/severity_model.pkl`
- `models/root_cause_model.pkl`
- `models/bertopic_model/` (if topic training is run)

---

## 🚀 Quick Start

### **Option 1: Unified Launcher (Recommended)**
```bash
# Windows
launch_apps.bat

# This starts both backend and frontend automatically
```

### **Option 2: Manual Launch**

**Terminal 1 - Backend:**
```bash
uvicorn src.backend.main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### **Access the Application**
- **Frontend**: http://localhost:5173 (or port shown in terminal)
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
# 🌍 Spatio-Temporal Event Analytics Engine

**A Practical DSA Project using KD-Tree + Fenwick Tree for Real-World Location-Based Datasets**

---

## 📋 Overview

This project implements an efficient query engine for spatio-temporal data using:
- **K-D Tree** → Fast spatial filtering (x, y coordinates)
- **Fenwick Tree** → Fast temporal filtering (time ranges)

### Real-World Applications
- 🚔 Crime hotspot detection
- 🌫️ Air quality monitoring
- 🚗 Traffic accident analysis
- 📡 Public Wi-Fi usage patterns

---

## 🎯 Problem Statement

Many real-world applications generate events at specific locations `(x, y)` and times `(t)`. 
We need to efficiently answer queries like:

> **"How many events occurred in this rectangular region during this time window?"**

**Example Queries:**
- "How many crimes happened in downtown Chicago between 10 PM and 2 AM?"
- "What's the total pollution measured in this area during rush hour?"
- "How many accidents occurred near this highway exit last week?"

---

## 🏗️ Architecture

### Data Structure Combination

```
KD-Tree (Spatial Index)
├── Each node represents a spatial region
├── Each node contains a Fenwick Tree for temporal queries
└── Enables fast pruning of irrelevant spatial regions

Fenwick Tree (Temporal Index)
├── Supports O(log T) range sum queries
├── Stores event counts per time bucket
└── Enables fast temporal filtering
```

### Why This Combination?

| Structure | Purpose | Time Complexity |
|-----------|---------|-----------------|
| **KD-Tree** | Spatial filtering | O(√N + k) for range query |
| **Fenwick Tree** | Temporal aggregation | O(log T) for range sum |
| **Combined** | Spatio-temporal query | ~O(V log T) where V = visited nodes |

---

## 📁 Project Structure

```
<<<<<<< HEAD
biologix/
├── data/                              # Training & grounding datasets
│   ├── synthetic_biosafety_incidents.csv    (3K records - included)
│   ├── advanced_synthetic_incidents.csv     (5K - generated locally)
│   ├── disease_outbreaks_HDX.csv            (WHO data - included)
│   └── OutputAnnotatedTexts-LLMs-ENSEMBLE_whoDons.csv
│
├── frontend/                          # React application
│   ├── src/
│   │   ├── pages/                    # Page components
│   │   ├── components/               # Reusable UI components
│   │   ├── lib/                      # API client & utilities
│   │   └── types/                    # TypeScript interfaces
│   └── package.json
│
├── models/                            # Trained ML models (generated locally)
│   ├── severity_model.pkl            # Must train locally
│   ├── root_cause_model.pkl          # Must train locally
│   └── bertopic_model/               # Optional: topic model
│
├── src/
│   ├── backend/                      # FastAPI server
│   │   ├── main.py                   # API endpoints
│   │   └── schemas.py                # Pydantic models
│   │
│   └── pipeline/                     # ML pipeline
│       ├── enhanced_analyzer.py      # Core analysis engine
│       ├── ner_engine.py             # Named Entity Recognition
│       ├── grounding.py              # WHO data integration
│       ├── preprocessing.py          # Data preprocessing
│       ├── train.py                  # Model training
│       ├── train_topics.py           # Topic model training
│       └── generate_advanced_data.py # Data generator
│
├── launch_apps.bat                   # Unified launcher (Windows)
├── requirements.txt                  # Python dependencies
└── README.md                         # This file
=======
dsael/
├── src/
│   ├── cpp/                    # Core C++ implementation
│   │   ├── fenwick.h          # Fenwick Tree implementation
│   │   ├── kdtree.h           # KD-Tree implementation
│   │   ├── spatiotemporal.h   # Combined query engine
│   │   └── main.cpp           # Demo application
│   ├── python/                 # Data processing
│   │   ├── data_loader.py     # Dataset loader
│   │   ├── preprocessor.py    # Coordinate conversion
│   │   └── generator.py       # Test data generator
│   └── web/                    # Visualization interface
│       ├── index.html
│       ├── app.js
│       └── styles.css
├── data/
│   ├── chicago_crimes_sample.csv
│   └── processed/
├── tests/
│   ├── test_fenwick.cpp
│   ├── test_kdtree.cpp
│   └── test_integration.cpp
├── docs/
│   ├── algorithm_explanation.md
│   ├── complexity_analysis.md
│   └── dataset_guide.md
├── build/
└── README.md
>>>>>>> 7c59cc4c235146ac8014f7619ac4553b9ecb9d74
```

---

<<<<<<< HEAD
## 🔧 Configuration

### **Environment Variables** (Optional)
Create a `.env` file in the root directory:
```env
# Backend
PORT=8000
RELOAD=true

# Frontend
VITE_API_URL=http://localhost:8000
```

### **Customization**
- **BSL-Pathogen Mapping**: Edit `src/pipeline/enhanced_analyzer.py` (line 102)
- **Trend Patterns**: Edit `src/pipeline/enhanced_analyzer.py` (line 161)
- **Compliance Codes**: Edit `src/pipeline/enhanced_analyzer.py` (line 89)

---

## 📚 Usage Guide

### **1. Analyze a Single Incident**
Navigate to `/analyze` page and paste incident text:
```
Example: "Technician suffered needlestick injury while disposing of 
E. coli cultures in BSL-2 lab. Single gloves were worn."
```

### **2. View Analytics Dashboard**
- **My Dashboard** (`/`): Upload your own CSV data
- **Training Dashboard** (`/dashboard`): Pre-computed analytics from 3K incidents
- **Topic Modeling** (`/topics`): Discover incident patterns

### **3. Upload Custom Data**
CSV must have these columns:
- `Incident_Text` - Incident description
- `Severity` - Low/Medium/High
- `Root_Cause` - Cause category
- `PPE_Compliance` - Compliant/Non-compliant
- `BSL_Level` - BSL-1/2/3/4
- `Date_Reported` - Date

### **4. Export Results**
All analysis pages support CSV/JSON export via download buttons.

---

## 🔌 API Documentation

### **Interactive API Docs**
Visit `http://localhost:8000/docs` when backend is running

### **Key Endpoints**

#### `POST /predict`
Analyze an incident and get comprehensive report
```json
{
  "text": "Your incident description here"
}
```

#### `GET /analytics/metrics`
Get dashboard KPIs (total incidents, severity distribution, etc.)

#### `GET /topics/info`
Get topic modeling results

#### `POST /analytics/upload`
Upload custom CSV dataset

Full API documentation available at `/docs` endpoint.
=======
## 🚀 Quick Start

### Prerequisites
- C++ compiler (g++ or MSVC)
- Python 3.8+
- Modern web browser

### Build & Run

```bash
# 1. Compile C++ code
cd src/cpp
g++ -std=c++17 -O2 main.cpp -o spatiotemporal.exe

# 2. Process dataset
cd ../python
python data_loader.py

# 3. Run query engine
cd ../../build
./spatiotemporal.exe

# 4. Open web interface
cd ../src/web
# Open index.html in browser
```

---

## 💡 Key Features

### 1. Efficient Query Engine
- ✅ Insert events: `insert_event(x, y, t, weight)`
- ✅ Range queries: `query(x1, y1, x2, y2, t1, t2)`
- ✅ Spatial pruning via bounding boxes
- ✅ Temporal aggregation via Fenwick trees

### 2. Real Dataset Support
- Chicago Crime Data
- NYC Traffic Accidents
- Air Quality Sensors
- Custom CSV datasets

### 3. Interactive Visualization
- Map-based query interface
- Temporal heatmaps
- Query result statistics
- Performance metrics

---

## 📊 Performance Analysis

### Complexity

| Operation | Time Complexity | Space Complexity |
|-----------|----------------|------------------|
| Build KD-Tree | O(N log N) | O(N) |
| Insert Event | O(log N × log T) | O(1) |
| Range Query | O(V × log T) | O(1) |

Where:
- N = number of events
- T = number of time buckets
- V = visited KD-Tree nodes (~√N for balanced queries)

### Benchmark Results (10,000 events)

```
Build Time:        45ms
Average Insert:    0.02ms
Average Query:     0.15ms
Memory Usage:      ~8MB
```

---

## 🎓 Educational Value

This project demonstrates:
1. ✅ **Advanced Data Structures** - KD-Tree, Fenwick Tree
2. ✅ **Algorithmic Optimization** - Spatial indexing, range queries
3. ✅ **Real-World Applications** - Crime analytics, environmental monitoring
4. ✅ **Software Engineering** - Modular design, testing, documentation
5. ✅ **Data Processing** - CSV parsing, coordinate conversion

---

## 📖 Documentation

- [Algorithm Explanation](docs/algorithm_explanation.md) - Detailed walkthrough
- [Complexity Analysis](docs/complexity_analysis.md) - Performance proofs
- [Dataset Guide](docs/dataset_guide.md) - Working with real data
- [API Reference](docs/api_reference.md) - Function documentation
>>>>>>> 7c59cc4c235146ac8014f7619ac4553b9ecb9d74

---

## 🧪 Testing

<<<<<<< HEAD
### **Run Enhancement Tests**
```bash
python test_enhancements.py
```

This validates:
- ✅ NER engine functionality
- ✅ Advanced dataset availability
- ✅ Enhanced analyzer integration

---

## 🎓 Key AI Components

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Severity Classifier** | Scikit-learn (TF-IDF + Random Forest) | Predict incident severity |
| **Root Cause Classifier** | Scikit-learn (TF-IDF + Random Forest) | Identify failure type |
| **Topic Modeling** | BERTopic (BERT embeddings) | Discover incident patterns |
| **NER Engine** | SpaCy EntityRuler | Extract entities (no training) |
| **Compliance Engine** | Rule-based knowledge base | Validate BSL-pathogen matches |
| **Trend Detector** | Pattern matching | Identify risk trends |
| **WHO Grounding** | Data fusion | Validate against real outbreaks |

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Team

**Team BioLogix**  
R.V. College of Engineering, Bangalore

---

## 🐛 Troubleshooting

### **"Models not found" error**
```bash
python src/pipeline/train.py
```

### **"Advanced dataset not found"**
```bash
python src/pipeline/generate_advanced_data.py
```

### **Frontend not connecting to backend**
- Ensure backend is running on `http://localhost:8000`
- Check `frontend/src/lib/api.ts` for correct API URL

### **SpaCy errors**
```bash
python -m spacy download en_core_web_sm
=======
```bash
# Run unit tests
cd tests
g++ test_fenwick.cpp -o test_fenwick.exe && ./test_fenwick.exe
g++ test_kdtree.cpp -o test_kdtree.exe && ./test_kdtree.exe

# Run integration tests
g++ test_integration.cpp -o test_integration.exe && ./test_integration.exe
>>>>>>> 7c59cc4c235146ac8014f7619ac4553b9ecb9d74
```

---

<<<<<<< HEAD
## 📧 Contact

For questions or support, please open an issue on GitHub.

---

## ⭐ Acknowledgments

- WHO for disease outbreak data
- Scikit-learn and SpaCy communities
- BERTopic creators
- All open-source contributors

---

**Made with ❤️ for biosafety professionals worldwide**
=======
## 📈 Example Queries

```cpp
// Query 1: Crime count in downtown area between 8 PM - 4 AM
int count = engine.query(
    41.87, -87.65,  // bottom-left corner
    41.90, -87.62,  // top-right corner
    1200, 240       // 8 PM (1200 min) to 4 AM (240 min)
);

// Query 2: All events in last hour at specific location
int recent = engine.query(
    lat-0.01, lon-0.01,
    lat+0.01, lon+0.01,
    current_time - 60, current_time
);
```

---

## 🔬 Extensions & Future Work

- [ ] 3D KD-Tree for altitude-based queries
- [ ] Dynamic tree balancing
- [ ] GPU acceleration for large datasets
- [ ] Machine learning integration for pattern detection
- [ ] Real-time streaming data support

---

## 📚 References

1. Bentley, J.L. (1975). "Multidimensional binary search trees used for associative searching"
2. Fenwick, P.M. (1994). "A new data structure for cumulative frequency tables"
3. Chicago Data Portal - Crime Dataset
4. Samet, H. (2006). "Foundations of Multidimensional and Metric Data Structures"

---

## 👥 Contributors

**Semester 3 DSA Project**  
Data Structures and Algorithms Practical

---

## 📝 License

This project is created for educational purposes.

---

**Built with ❤️ for learning advanced data structures**
>>>>>>> 7c59cc4c235146ac8014f7619ac4553b9ecb9d74
