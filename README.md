# AWS High Availability Web Application on AWS

## Overview

This project demonstrates the deployment of a highly available and scalable web application using Amazon Web Services (AWS).

The infrastructure uses an Application Load Balancer (ALB) to distribute incoming HTTP traffic across EC2 instances managed by an Auto Scaling Group. Apache HTTP Server hosts the marketplace frontend, while Amazon RDS for MySQL provides managed relational database services.

The project also integrates Amazon S3 for object storage and Cross-Region Replication, CloudWatch for monitoring, SNS for notifications, and CloudTrail for auditing AWS account activity.

This project was implemented as a hands-on Cloud Computing and DevOps learning project.

## Architecture

The project uses an AWS-based architecture to deploy and manage a highly available web application.

```text
                         Internet
                            |
                            v
                Application Load Balancer
                            |
                            v
                      Target Group
                            |
                            v
                  Auto Scaling Group
                            |
                 +----------+----------+
                 |                     |
                 v                     v
              EC2 Instance         EC2 Instance
                 |                     |
                 +----------+----------+
                            |
                            v
                     Amazon RDS
                       (MySQL)


       Supporting AWS Services:

       Amazon S3 + Cross-Region Replication
       Amazon CloudWatch + Amazon SNS
       AWS CloudTrail
       Launch Templates
       Security Groups
```

The application infrastructure uses the AWS Default VPC and its subnets. Supporting services provide database management, object storage, monitoring, notifications, and auditing.

### AWS Services Used

| AWS Service | Purpose |
|---|---|
| Amazon VPC | Networking using the AWS Default VPC |
| Amazon EC2 | Hosts the Apache web application |
| Launch Templates | Defines EC2 instance configurations |
| Auto Scaling Group | Manages EC2 instance capacity |
| Application Load Balancer | Distributes incoming HTTP traffic |
| Target Groups | Registers EC2 instances and performs health checks |
| Security Groups | Controls network access |
| Amazon RDS (MySQL) | Managed relational database |
| Amazon S3 | Object storage |
| S3 Versioning | Maintains multiple versions of objects |
| S3 Cross-Region Replication | Replicates objects to another AWS Region |
| Amazon CloudWatch | Infrastructure monitoring and alarms |
| CloudWatch Dashboard | Visualizes monitoring metrics |
| Amazon SNS | Sends monitoring notifications |
| AWS CloudTrail | Records AWS account activity and API events |

## Project Features

- High-availability web application architecture.
- Apache web server deployment on Amazon EC2.
- Application Load Balancer with Target Group health checks.
- EC2 provisioning through Launch Templates.
- Auto Scaling Group configuration.
- MySQL database hosted on Amazon RDS.
- Restricted database connectivity through security groups.
- Amazon S3 bucket versioning.
- Cross-Region Replication between S3 buckets.
- CloudWatch monitoring and alarms.
- CloudWatch dashboard for infrastructure visibility.
- SNS email notification configuration.
- CloudTrail auditing and event logging.

## Infrastructure Configuration

| Component | Configuration |
|---|---|
| AWS Region | Asia Pacific (Sydney) – `ap-southeast-2` |
| Networking | AWS Default VPC |
| Compute | Amazon EC2 |
| Operating System | Amazon Linux 2023 |
| Web Server | Apache HTTP Server |
| Instance Provisioning | Launch Template |
| Scaling | Auto Scaling Group |
| Load Balancer | Application Load Balancer |
| Listener | HTTP – Port 80 |
| Target Group | HTTP – Port 80 |
| Database | Amazon RDS for MySQL |
| Storage | Amazon S3 |
| Replication | S3 Cross-Region Replication |
| Monitoring | Amazon CloudWatch |
| Notifications | Amazon SNS |
| Auditing | AWS CloudTrail |

## Application Load Balancing

The Application Load Balancer receives incoming HTTP requests and forwards them to healthy EC2 instances registered in the Target Group.

Target Group health checks monitor the availability of backend instances.

When an instance becomes unhealthy, the load balancer stops routing traffic to that target while healthy targets remain available.

## Auto Scaling

An Auto Scaling Group manages EC2 instances using a predefined Launch Template.

The Launch Template contains the instance configuration, including:

- Amazon Machine Image (AMI)
- Instance type
- Key pair
- Security group
- Storage configuration
- User Data script for Apache installation

The Auto Scaling Group manages the desired EC2 capacity and supports instance replacement and scaling according to its configured policies.

## Database Integration

Amazon RDS for MySQL is used as the managed relational database service.

The database is configured with:

- MySQL database engine.
- DB subnet group using the Default VPC subnets.
- Public accessibility disabled.
- Dedicated RDS security group.
- MySQL port 3306 access restricted to the EC2 security group.

The EC2 environment connects to the RDS database through the private network.

## Amazon S3 Storage and Replication

Amazon S3 provides object storage for the project.

The storage configuration includes:

- Source S3 bucket.
- Destination S3 bucket in another AWS Region.
- Bucket versioning.
- Cross-Region Replication (CRR).
- IAM role for replication permissions.

New eligible objects uploaded to the source bucket are replicated to the destination bucket according to the configured replication rule.

## Monitoring and Notifications

### Amazon CloudWatch

CloudWatch is used to monitor AWS infrastructure.

Configured components include:

- EC2 CPU utilization alarms.
- CloudWatch monitoring dashboard.
- Infrastructure metric visualization.

### Amazon SNS

Amazon SNS is integrated with CloudWatch alarm notifications to deliver alerts to subscribed email endpoints.

### AWS CloudTrail

CloudTrail is configured to record AWS account management events.

The trail delivers audit logs to an S3 bucket, providing visibility into AWS resource and account activity.

## Deployment Workflow

### 1. Networking and Security

- Selected the AWS Default VPC.
- Verified default subnets across Availability Zones.
- Created dedicated security groups for ALB, EC2, and RDS.

### 2. EC2 and Apache Deployment

- Created an EC2 key pair.
- Created a Launch Template.
- Configured Amazon Linux 2023.
- Used User Data to install and start Apache.
- Launched and verified the EC2 web server.

### 3. Load Balancing

- Created an HTTP Target Group.
- Configured health checks.
- Created an internet-facing Application Load Balancer.
- Connected the ALB listener to the Target Group.

### 4. Auto Scaling

- Created an Auto Scaling Group.
- Connected it to the Launch Template.
- Configured the selected subnets and scaling capacity.

### 5. Database

- Created an RDS DB subnet group.
- Provisioned a MySQL database.
- Configured database security-group access.
- Connected from the EC2 environment.

### 6. Storage

- Created source and destination S3 buckets.
- Enabled bucket versioning.
- Configured Cross-Region Replication.
- Verified object replication.

### 7. Monitoring and Auditing

- Configured CloudWatch alarms.
- Created a CloudWatch dashboard.
- Configured SNS notifications.
- Created and verified a CloudTrail trail.

## Screenshots

The following screenshots demonstrate the deployed application and core AWS infrastructure.

### Marketplace Website

![Marketplace Homepage](screenshots/01-marketplace-homepage.png)

### Application Load Balancer

![Application Load Balancer](screenshots/02-application-load-balancer.png)

### Target Group Health

![Healthy Targets](screenshots/03-target-group-healthy.png)

### EC2 Instances

![EC2 Instances](screenshots/04-ec2-instances.png)

### Traffic Distribution

![Traffic Distribution](screenshots/05-traffic-distribution.png)

### Auto Scaling Group

![Auto Scaling Group](screenshots/06-auto-scaling-group.png)

### Launch Template

![Launch Template](screenshots/07-launch-template.png)

### RDS MySQL Database

![RDS MySQL Database](screenshots/08-rds-mysql-database.png)

### S3 Buckets

![S3 Buckets](screenshots/10-s3-buckets.png)

### S3 Cross-Region Replication

![S3 Cross-Region Replication](screenshots/11-s3-cross-region-replication.png)

### CloudWatch Dashboard

![CloudWatch Dashboard](screenshots/12-cloudwatch-dashboard.png)

### Architecture Diagram

![AWS Architecture](screenshots/architecture.png)

## Technologies

- Amazon Web Services (AWS)
- Amazon EC2
- Application Load Balancer
- Auto Scaling Groups
- Launch Templates
- Amazon RDS for MySQL
- Amazon S3
- S3 Cross-Region Replication
- Amazon CloudWatch
- Amazon SNS
- AWS CloudTrail
- Amazon Linux
- Apache HTTP Server
- Linux and SSH
- HTML, CSS, and JavaScript
- Networking and Security Groups

## Learning Outcomes

- Understanding AWS networking and infrastructure.
- Deploying web applications on EC2.
- Configuring Application Load Balancers and Target Groups.
- Automating EC2 provisioning through Launch Templates.
- Implementing Auto Scaling.
- Connecting EC2 instances to managed RDS databases.
- Configuring S3 versioning and Cross-Region Replication.
- Monitoring infrastructure using CloudWatch.
- Configuring SNS-based notifications.
- Auditing AWS account activity using CloudTrail.
- Understanding cloud security and cost management.

## Cost Management

AWS resources may incur charges depending on the service, Region, account eligibility, and usage.

The project uses potentially billable services, including EC2, Application Load Balancer, RDS, S3, and CloudWatch.

Cost management considerations:

- Monitor AWS billing and usage regularly.
- Stop EC2 instances when they are not required.
- Delete unused Load Balancers and RDS instances.
- Review S3 storage and replication costs.
- Remove unused resources after project demonstrations.

Resources should be stopped or deleted when they are no longer required to avoid unnecessary charges.

## Author

**Abhishek Gadekar**

GitHub: [abhi1036](https://github.com/abhi1036)

This project was built as a hands-on AWS Cloud Computing and DevOps learning project.