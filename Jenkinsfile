pipeline {
  agent any
  tools {
    maven 'maven3'
    jdk 'jdk21'
  }
  environment {
    DOCKER_HOST    = 'npipe:////./pipe/dockerDesktopLinuxEngine'
    FRONTEND_IMAGE = "hemalatha7002/flashcart"
    BACKEND_IMAGE  = "hemalatha7002/flashcart-backend"
    TAG            = "${BUILD_NUMBER}"
  }
  stages {
    stage('Checkout') {
      steps {
        git branch: 'main', url: 'https://github.com/hemalathar2024lcse-bot/flashcart.git'
      }
    }
    stage('Maven Build (Frontend + Spring Boot)') {
      steps {
        bat 'mvn clean install'
      }
    }
    stage('SonarQube Analysis') {
      steps {
        // 'sonarqube' must match the server name in Manage Jenkins > System
        withSonarQubeEnv('sonarqube') {
          bat 'mvn org.sonarsource.scanner.maven:sonar-maven-plugin:sonar -Dsonar.projectKey=flashcart -Dsonar.projectName=flashcart -Dsonar.host.url=%SONAR_HOST_URL% -Dsonar.token=%SONAR_AUTH_TOKEN%'
        }
      }
    }
    stage('Quality Gate') {
      steps {
        timeout(time: 5, unit: 'MINUTES') {
          waitForQualityGate abortPipeline: true
        }
      }
    }
    stage('Docker Build') {
      steps {
        bat 'docker build -t %FRONTEND_IMAGE%:%TAG% -t %FRONTEND_IMAGE%:latest .'
        bat 'docker build -f Dockerfile.backend -t %BACKEND_IMAGE%:%TAG% -t %BACKEND_IMAGE%:latest .'
      }
    }
    stage('Push to DockerHub') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                         usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          bat 'echo %DH_PASS%| docker login -u %DH_USER% --password-stdin'
          retry(3) { bat 'docker push %FRONTEND_IMAGE%:%TAG%' }
          retry(3) { bat 'docker push %FRONTEND_IMAGE%:latest' }
          retry(3) { bat 'docker push %BACKEND_IMAGE%:%TAG%' }
          retry(3) { bat 'docker push %BACKEND_IMAGE%:latest' }
        }
      }
    }
    stage('Deploy (MySQL + Backend + Frontend)') {
      steps {
        // Remove the old single-container deployment that used port 3000
        bat 'docker rm -f flashcart || exit 0'
        bat 'docker compose up -d --build'
      }
    }
  }
}
