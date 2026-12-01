# AWS High Availability Web Application Using Application Load Balancer

## Overview

This project demonstrates a highly available web application deployed on AWS using two EC2 instances behind an Application Load Balancer (ALB).

The same marketplace frontend is hosted on both EC2 instances using Apache HTTP Server. The ALB distributes incoming HTTP requests across healthy instances and performs health checks to monitor backend availability.

The project demonstrates load balancing, health monitoring, traffic distribution, and fault tolerance through hands-on AWS implementation.

## Architecture

**User → Application Load Balancer → Target Group → EC2 Instance 1 / EC2 Instance 2**

### AWS Services Used

- Amazon EC2 – Hosts the web application on two instances.
- Application Load Balancer – Distributes incoming traffic across instances.
- Target Group – Registers instances and manages health checks.
- Security Groups – Control inbound and outbound network traffic.
- Apache HTTP Server – Serves the static website.
- AWS Instance Metadata Service (IMDSv2) – Retrieves instance metadata for backend identification.

## Project Architecture

Two EC2 instances run identical copies of the marketplace website.

The Application Load Balancer receives HTTP requests and forwards them to registered, healthy targets. If an instance becomes unhealthy, the ALB stops routing traffic to that instance and continues forwarding requests to healthy targets.

## Features

- Two EC2 web servers
- Identical website deployment across instances
- Application Load Balancer
- Target Group health checks
- HTTP traffic distribution
- Backend identification using hostname, private IP and instance ID
- Fault-tolerance testing
- Instance recovery testing
- Responsive marketplace frontend

## Infrastructure Configuration

| Component | Configuration |
|---|---|
| Region | Asia Pacific (Sydney) – ap-southeast-2 |
| Compute | 2 Amazon EC2 instances |
| Web server | Apache HTTP Server |
| Load balancer | Application Load Balancer |
| Listener | HTTP – Port 80 |
| Target Group | HTTP – Port 80 |
| Health check path | `/index.html` |
| Website | Static marketplace frontend |

## Traffic Distribution

The ALB forwards incoming requests to healthy registered instances.

To verify traffic distribution, backend metadata is exposed through a `server-info.json` endpoint.

Example response:

```json
{
  "hostname": "ip-172-31-37-49",
  "private_ip": "172.31.37.49",
  "instance_id": "i-0bc84df76aeb6ad33"
}
```

By sending multiple requests through the ALB, responses can be observed coming from different EC2 instances.

The ALB does not guarantee strict round-robin alternation for every request.

## Fault Tolerance

Fault tolerance was tested by stopping one EC2 instance while keeping the other running.

The test verifies that:

1. The stopped instance becomes unhealthy/unavailable.
2. The ALB stops routing traffic to the unavailable target.
3. The website remains accessible through the remaining healthy instance.
4. The stopped instance is restarted.
5. The instance returns to a healthy state in the Target Group.

## Screenshots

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

### Fault Tolerance
![Fault Tolerance](screenshots/06-fault-tolerance.png)

## Deployment

### 1. Launch EC2 Instances

Launch two EC2 instances in the same VPC, preferably across different Availability Zones.

Configure security groups to allow:

- HTTP (Port 80)
- SSH (Port 22) or EC2 Instance Connect access as appropriate

### 2. Install Apache

On both instances:

```bash
sudo dnf install httpd -y
sudo systemctl enable httpd
sudo systemctl start httpd
```

### 3. Deploy Website

Copy the website files to the Apache document root:

```bash
/var/www/html/
```

Deploy identical files on both instances.

### 4. Configure Target Group

Create an HTTP target group:

- Protocol: HTTP
- Port: 80
- Health check path: `/index.html`

Register both EC2 instances.

### 5. Create Application Load Balancer

Create an internet-facing Application Load Balancer.

Configure:

- Listener: HTTP Port 80
- Default action: Forward to the target group
- Availability Zones: Select the appropriate public subnets

### 6. Test

Open the ALB DNS name in a browser.

Send multiple requests and verify that responses originate from both EC2 instances.

## Technologies

- Amazon Web Services (AWS)
- EC2
- Application Load Balancer (ALB)
- Target Groups
- Apache HTTP Server
- Linux
- HTML
- CSS
- JavaScript
- HTTP
- Networking and Security Groups

## Learning Outcomes

- Understanding AWS load balancing
- Deploying web applications on EC2
- Configuring target groups and health checks
- Understanding backend traffic distribution
- Testing application availability
- Implementing basic fault-tolerance scenarios
- Working with Linux server administration
- Understanding cloud networking fundamentals

## Cost Management

AWS resources used in this project may incur charges depending on account eligibility, region, resource type, and usage.

Resources should be stopped or deleted when they are no longer required.

## Author

**Abhishek Gadekar**

GitHub: [abhi1036](https://github.com/abhi1036)

This project was built as a hands-on AWS and cloud infrastructure learning project.
