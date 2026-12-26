# 🏢 RH Connect – Application de gestion des ressources humaines

## 📌 Présentation du projet

**RH Connect** est une application web Full Stack développée dans le cadre de mon stage au sein du groupe **OCP – Safi**.

L'objectif principal du projet est de digitaliser et de simplifier les processus de gestion des ressources humaines à travers une plateforme centralisée permettant de gérer les employés, de suivre les présences, de traiter les demandes de congé et de contrôler les heures de travail.

Cette solution vise à améliorer l'efficacité des opérations RH, à faciliter le suivi administratif et à réduire les tâches manuelles.

## 🎯 Objectifs du projet

- Centraliser les informations relatives aux employés.
- Faciliter le suivi des présences et des absences.
- Simplifier la gestion des demandes de congé.
- Assurer le suivi des heures de travail.
- Calculer les retards des employés.
- Optimiser les processus de gestion des ressources humaines.

## ✨ Fonctionnalités principales

### 👥 1. Gestion des employés
- Ajouter, modifier, consulter et gérer les informations des employés.
- Centraliser les dossiers des collaborateurs.
- Faciliter l'accès aux informations RH.

### ⏱️ 2. Gestion des présences
- Enregistrer les présences des employés.
- Suivre les horaires de travail.
- Calculer les retards.
- Consulter l'historique des présences et des absences.

### 🏖️ 3. Gestion des congés
- Soumettre des demandes de congé.
- Consulter les demandes.
- Suivre l'état des demandes de congé.
- Faciliter le processus de gestion des absences.

### 📊 4. Suivi du temps de travail
- Suivre les heures de travail effectuées.
- Calculer le temps de travail.
- Faciliter le contrôle des horaires.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Java 17 | Développement Backend |
| Spring Boot | Création des services Backend et API REST |
| React.js | Développement de l'interface utilisateur |
| PostgreSQL | Gestion de la base de données |
| Spring Security | Sécurisation de l'application |
| JWT | Authentification et gestion des jetons |
| Flyway | Gestion des migrations de la base de données |
| Git & GitHub | Gestion du code source |

## 🏗️ Architecture de l'application

L'application repose sur une architecture Client-Serveur composée de deux parties principales :

- **Frontend :** développé avec React.js pour offrir une interface utilisateur interactive.
- **Backend :** développé avec Spring Boot pour gérer la logique métier, les traitements et les API REST.
- **Base de données :** PostgreSQL pour assurer le stockage et la persistance des données.

```text
                  RH CONNECT
                      |
             +--------+--------+
             |                 |
          FRONTEND           BACKEND
          React.js         Spring Boot
                               |
                         API REST
                               |
                          PostgreSQL
```

## 🚀 Installation et lancement du projet

### Prérequis

Avant de lancer le projet, assurez-vous de disposer des éléments suivants :

- Java 17
- Node.js et npm
- PostgreSQL
- Maven
- Git

### 1. Cloner le dépôt

```bash
git clone <URL_DU_DEPOT>
cd rh-connect
```

### 2. Lancer le Backend

Configurer les paramètres de connexion PostgreSQL dans le fichier `application.properties` ou `application.yml`.

Puis exécuter :

```bash
mvn spring-boot:run
```

### 3. Lancer le Frontend

Accéder au répertoire du frontend :

```bash
cd frontend
npm install
npm run dev
```

## 🧠 Compétences développées

La réalisation de ce projet m'a permis de renforcer mes compétences dans plusieurs domaines :

- Développement Full Stack avec Java et Spring Boot.
- Développement d'interfaces web avec React.js.
- Conception et intégration d'API REST.
- Gestion de bases de données relationnelles avec PostgreSQL.
- Implémentation de la logique métier.
- Sécurisation des applications web.
- Travail en équipe et résolution de problèmes.
- Compréhension des besoins métiers et leur traduction en solutions techniques.

## 👩‍💻 Contexte du projet

| Information | Détail |
|---|---|
| Projet | RH Connect |
| Organisation | OCP – Safi, Maroc |
| Type | Stage en développement Full Stack |
| Période | Juillet – Septembre 2026 |
| Rôle | Stagiaire Développeuse Full Stack |

---

⭐ **RH Connect** – Une solution digitale pour moderniser et optimiser la gestion des ressources humaines.

*Projet réalisé dans le cadre de mon stage au sein du groupe OCP à Safi.*
