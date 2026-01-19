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

---

## 📁 Project Structure

```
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
```

---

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

---

## 🧪 Testing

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
```

---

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
