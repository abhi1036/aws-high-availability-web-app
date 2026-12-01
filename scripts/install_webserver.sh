#!/bin/bash
set -euo pipefail

# Run as root on Amazon Linux 2023.
dnf install -y httpd
systemctl enable --now httpd

# Copy the website files into the Apache document root before running this script,
# or adjust the source path below to match your deployment.
WEB_ROOT="/var/www/html"
SOURCE_DIR="${1:-/tmp/website}"

cp -r "${SOURCE_DIR}/." "${WEB_ROOT}/"
chown -R apache:apache "${WEB_ROOT}"
chmod -R 755 "${WEB_ROOT}"

# Get EC2 metadata using IMDSv2.
TOKEN=$(curl -sS -X PUT "http://169.254.169.254/latest/api/token" \
  -H "X-aws-ec2-metadata-token-ttl-seconds: 21600")
HOSTNAME=$(hostname)
PRIVATE_IP=$(curl -sS -H "X-aws-ec2-metadata-token: ${TOKEN}" \
  http://169.254.169.254/latest/meta-data/local-ipv4)
INSTANCE_ID=$(curl -sS -H "X-aws-ec2-metadata-token: ${TOKEN}" \
  http://169.254.169.254/latest/meta-data/instance-id)

cat > "${WEB_ROOT}/server-info.json" <<EOF
{
  "hostname": "${HOSTNAME}",
  "private_ip": "${PRIVATE_IP}",
  "instance_id": "${INSTANCE_ID}"
}
EOF

# Prevent caching of server identity through Apache configuration.
cat > /etc/httpd/conf.d/server-info-cache.conf <<'EOF'
<Files "server-info.json">
  Header set Cache-Control "no-store, no-cache, must-revalidate, max-age=0"
  Header set Pragma "no-cache"
  Header set Expires "0"
</Files>
EOF

apachectl configtest
systemctl restart httpd

echo "Deployment complete. Test: curl http://localhost/server-info.json"
