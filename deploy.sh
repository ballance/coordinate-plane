#!/bin/bash

set -e

echo "🚀 Deploying coordinate plane app to coordinate-plane.bastionforge.com"

# Check if Terraform is installed
if ! command -v terraform &> /dev/null; then
    echo "❌ Terraform is not installed. Please install it first."
    exit 1
fi

# Check if AWS CLI is configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS CLI is not configured. Please run 'aws configure' first."
    exit 1
fi

cd terraform

echo "📋 Initializing Terraform..."
terraform init

echo "📋 Planning Terraform deployment..."
terraform plan

echo "🤔 Do you want to apply these changes? (y/N)"
read -r response
if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
    echo "🏗️  Applying Terraform configuration..."
    terraform apply -auto-approve
    
    echo "✅ Deployment complete!"
    echo ""
    echo "📋 Deployment Summary:"
    terraform output
    echo ""
    echo "🌐 Your website will be available at: https://coordinate-plane.bastionforge.com"
    echo "⚠️  Note: It may take up to 15 minutes for the SSL certificate to be issued and propagated."
    echo "📡 CloudFront distribution may take 5-10 minutes to deploy globally."
else
    echo "❌ Deployment cancelled."
fi