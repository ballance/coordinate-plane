# Coordinate Plane Learning Tool

An interactive web application for learning about coordinate planes and the number line.

## Features

- Interactive coordinate grid with clickable points
- Real-time coordinate display
- Clear visual representation of x and y axes
- Responsive design for mobile and desktop
- Toggle grid numbers visibility
- Clear points functionality

## Local Development

Simply open `index.html` in your web browser to run the application locally.

## Deployment

This project is configured for deployment to AWS using Terraform with:
- S3 static website hosting
- CloudFront CDN with custom domain
- SSL certificate via AWS Certificate Manager
- Route 53 DNS configuration

### Prerequisites

1. AWS CLI configured with appropriate credentials
2. Terraform installed
3. Access to the `bastionforge.com` Route 53 hosted zone

### Deploy to Production

Run the deployment script:

```bash
./deploy.sh
```

This will:
1. Initialize Terraform
2. Show the deployment plan
3. Apply the infrastructure changes
4. Upload the website files to S3

The site will be available at: https://coordinate-plane.bastionforge.com

### Manual Terraform Commands

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

### Infrastructure Components

- **S3 Bucket**: Static website hosting with proper security configuration
- **CloudFront**: Global CDN with custom domain and SSL
- **Route 53**: DNS records for the custom domain
- **ACM Certificate**: SSL/TLS certificate for HTTPS
- **IAM Policies**: Secure access between services

## File Structure

```
├── index.html          # Main HTML file
├── style.css          # CSS styling
├── script.js          # JavaScript functionality
├── deploy.sh          # Deployment script
├── terraform/         # Infrastructure as Code
│   ├── main.tf        # Main Terraform configuration
│   ├── variables.tf   # Variable definitions
│   ├── outputs.tf     # Output values
│   └── upload.tf      # S3 file upload configuration
└── README.md          # This file
```

## Author

Made by Sebastian Ballance - bash at ballance dot it