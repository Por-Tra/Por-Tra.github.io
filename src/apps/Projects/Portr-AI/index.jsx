

import { ProjectLayout, ProjectSidebar } from '../../../components/ProjectLayout';


import screenshot1 from '../../../assets/Proj-P-AI/logo.webp';
import screenshot2 from '../../../assets/Proj-P-AI/benchmark_loss.webp';
import screenshot3 from '../../../assets/Proj-P-AI/benchmark_optimization.webp';
import screenshot4 from '../../../assets/Proj-P-AI/benchmark_overview.webp';
import screenshot5 from '../../../assets/Proj-P-AI/benchmark_stats.webp';
import screenshot6 from '../../../assets/Proj-P-AI/benchmark_system.webp';



export const config = {
  id: 'Port-AI-project',
  name: 'PORTR-AI',
  icon: '/icons/P-AI-logo.webp',
  defaultWidth: 700,
  defaultHeight: 520,
};

export const projectData = {
  title: "PORTR-AI",
  description: {
    FR: "Projet personnel de développement d'un LLM from scratch, nommé PORTR-AI, utilisant une architecture de transformer. Le LLM est basé sur la même architecture que GPT-2. Actuellement en cours de développement, le projet possède déjà 3 versions dont 2 modèles à 13 millions de paramètres et 1 modèle à 200 millions de paramètres. Le prochain objectif est de développer un modèle à 1 milliard de paramètres.",
    EN: "Personal project to build an LLM from scratch, called PORTR-AI, using a transformer architecture. The LLM is based on the same architecture as GPT-2. Currently in development, the project already has 3 versions including 2 models with 13 million parameters and 1 model with 200 million parameters. The next goal is to develop a model with 1 billion parameters.",
    ES: "Proyecto personal de desarrollo de un LLM desde cero, llamado PORTR-AI, basado en una arquitectura transformer. El LLM utiliza la misma arquitectura que GPT-2. Actualmente en desarrollo, el proyecto ya tiene 3 versiones incluyendo 2 modelos con 13 millones de parámetros y 1 modelo con 200 millones de parámetros. El próximo objetivo es desarrollar un modelo con 1 mil millones de parámetros."
  },
  languages: ["Python"],
  team: { FR: "Travail en solo", EN: "Solo project", ES: "Trabajo individual" },
  date: { FR: "Décembre 2024 - Date à déterminer", EN: "November 2024 - Date to be determined", ES: "Noviembre 2024 - Fecha por determinar" },
  features: [
    { FR: "Modèle de base capable de générer de long textes en suivant la prédiction du prochain mot mais avec des limitations au niveau de la qualité du texte généré.", EN: "Basic model capable of generating long texts by following the prediction of the next word but with limitations in terms of the quality of the generated text.", ES: "Modelo básico capaz de generar textos largos siguiendo la predicción de la siguiente palabra pero con limitaciones en cuanto a la calidad del texto generado." },
    { FR: "Modèle avec Supervised Fine-tuning (SFT) pour améliorer les performances et la qualité des réponses générées.", EN: "Model with Supervised Fine-tuning to improve performance and generated output quality", ES: "Modelo con Ajuste Fino Supervisado para mejorar el rendimiento y la calidad de las respuestas generadas" }
  ],
  role: { FR: "Développeur principal et unique", EN: "Lead and sole developer", ES: "Desarrollador principal y único" },
  skills: [
    "Python",
    "Machine Learning",
    { FR: "Architecture de transformer", EN: "Transformer architecture", ES: "Arquitectura transformer" },
    { FR: "Entraînement de modèles de langage", EN: "Language model training", ES: "Entrenamiento de modelos de lenguaje" },
    { FR: "Optimisation de modèles", EN: "Model optimization", ES: "Optimización de modelos" },
    {
      FR: "Recherche et veille technologique (presque 2 ans de veille sur les avancées en NLP et LLM)",
      EN: "Research and technology watch (almost 2 years following advances in NLP and LLMs)",
      ES: "Investigación y vigilancia tecnológica (casi 2 años siguiendo los avances en NLP y LLM)"
    }
  ],
  steps: [
    { FR: "Recherche et analyse des architectures Transformer", EN: "Research and analysis of Transformer architectures", ES: "Investigación y análisis de las arquitecturas Transformer" },
    { FR: "Collecte des données via web crawler", EN: "Data collection with a web crawler", ES: "Recopilación de datos mediante un web crawler" },
    { FR: "Tokenisation et prétraitement des données", EN: "Tokenization and data preprocessing", ES: "Tokenización y preprocesamiento de los datos" },
    { FR: "Construction du dataset", EN: "Building the dataset", ES: "Construcción del dataset" },
    { FR: "Embeddings et encodage positionnel", EN: "Embeddings and positional encoding", ES: "Embeddings y codificación posicional" },
    "Self-attention",
    "Multi-head attention",
    { FR: "Bloc Transformer", EN: "Transformer block", ES: "Bloque Transformer" },
    { FR: "Modèle GPT complet", EN: "Full GPT model", ES: "Modelo GPT completo" },
    { FR: "Fonction de perte", EN: "Loss function", ES: "Función de pérdida" },
    { FR: "Optimisation", EN: "Optimization", ES: "Optimización" },
    { FR: "Entraînement", EN: "Training", ES: "Entrenamiento" },
    { FR: "Génération de texte", EN: "Text generation", ES: "Generación de texto" },
    { FR: "Optimisations et améliorations", EN: "Optimizations and improvements", ES: "Optimizaciones y mejoras" },
    { FR: "Évaluation", EN: "Evaluation", ES: "Evaluación" },
    { FR: "Passage à l'échelle", EN: "Scaling up", ES: "Escalado" },
    { FR: "Supervised Fine-tuning (SFT)", EN: "Supervised Fine-tuning (SFT)", ES: "Ajuste fino supervisado (SFT)" },
    { FR: "Evaluation du modèle SFT", EN: "Evaluation of the SFT model", ES: "Evaluación del modelo SFT" },
    { FR: "Publication du modèle sur github", EN: "Publishing the model on github", ES: "Publicación del modelo en github" }
  ],
  images: [screenshot1, screenshot2, screenshot3, screenshot4, screenshot5, screenshot6],
    screenshotSections: [
      {
        title: "Logo",
        images: [screenshot1]
      },
      {
        title: { FR: "Fonction de perte", EN: "Loss function", ES: "Función de pérdida" },
        images: [screenshot2]
      },
      {
        title: { FR: "Optimisation", EN: "Optimization", ES: "Optimización" },
        images: [screenshot3]
      },
      {
        title: { FR: "Vue d'ensemble de l'entraînement", EN: "Training overview", ES: "Vista general del entrenamiento" },
        images: [screenshot4]
      },
      {
        title: { FR: "Statistiques de l'entraînement", EN: "Training statistics", ES: "Estadísticas del entrenamiento" },
        images: [screenshot5]
      },
      {
        title: { FR: "Information sur le système", EN: "System information", ES: "Información del sistema" },
        images: [screenshot6]
      }
    ]
};

export const Component = ({ onOpenApp, currentLanguage }) => {
  return (
    <ProjectLayout
      projectData={projectData}
      addressPath={{ FR: "C:\\Projets\\PORTR-AI", EN: "C:\\Projects\\PORTR-AI", ES: "C:\\Proyectos\\PORTR-AI" }}
      addressIcon="/icons/folder.webp"
      subtitle={{ FR: "LLM from scratch en Python", EN: "LLM from scratch in Python", ES: "LLM desde cero en Python" }}
      headerIcon="/icons/P-AI-logo.webp"
      onOpenApp={onOpenApp}
      currentLanguage={currentLanguage}
      sidebar={
        <ProjectSidebar
          projectData={projectData}
          githubUrl="https://github.com/Por-Tra/Portr-AI"
          technologies={["Python"]}
          currentLanguage={currentLanguage}
        />
      }
    />
  );
};
