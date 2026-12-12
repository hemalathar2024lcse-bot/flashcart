pipeline {
  agent any
  tools {
    maven 'maven3'
    jdk 'jdk21'
  }
  environment {
    DOCKER_HOST = 'npipe:////./pipe/dockerDesktopLinuxEngine'
    IMAGE = "hemalatha7002/flashcart"
    TAG   = "${BUILD_NUMBER}"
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
    stage('Docker Build') {
      steps {
        bat 'docker build -t %IMAGE%:%TAG% -t %IMAGE%:latest .'
      }
    }
    stage('Push to DockerHub') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                         usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          bat 'echo %DH_PASS%| docker login -u %DH_USER% --password-stdin'
          retry(3) { bat 'docker push %IMAGE%:%TAG%' }
          retry(3) { bat 'docker push %IMAGE%:latest' }
        }
      }
    }
    stage('Docker Run') {
      steps {
        bat 'docker rm -f flashcart || exit 0'
        bat 'docker run -d --name flashcart -p 3000:80 %IMAGE%:latest'
      }
    }
  }
}
