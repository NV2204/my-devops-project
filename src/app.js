
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DevOps Hub | CI/CD Dashboard</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background: #0b1120;
            color: #f8fafc;
            line-height: 1.6;
        }

        header {
            padding: 22px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #111c32;
            border-bottom: 1px solid #26344d;
        }

        .logo {
            font-size: 23px;
            font-weight: bold;
            color: #38bdf8;
        }

        nav a {
            color: #cbd5e1;
            text-decoration: none;
            margin-left: 25px;
            font-size: 14px;
        }

        nav a:hover {
            color: #38bdf8;
        }

        .hero {
            text-align: center;
            padding: 90px 20px 65px;
            background:
                radial-gradient(circle at top, #1e3a5f, transparent 65%);
        }

        .tag {
            display: inline-block;
            background: #12304a;
            color: #38bdf8;
            border: 1px solid #25638b;
            padding: 7px 16px;
            border-radius: 30px;
            font-size: 13px;
            margin-bottom: 25px;
        }

        .hero h1 {
            font-size: clamp(35px, 6vw, 58px);
            margin-bottom: 18px;
        }

        .hero h1 span {
            color: #38bdf8;
        }

        .hero p {
            max-width: 650px;
            margin: auto;
            color: #aab8cb;
            font-size: 17px;
        }

        .button {
            display: inline-block;
            margin-top: 30px;
            padding: 13px 25px;
            background: #0284c7;
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: bold;
            transition: 0.3s;
        }

        .button:hover {
            background: #0ea5e9;
            transform: translateY(-3px);
        }

        .container {
            max-width: 1100px;
            margin: auto;
            padding: 45px 20px;
        }

        .section-title {
            text-align: center;
            font-size: 28px;
            margin-bottom: 12px;
        }

        .section-subtitle {
            text-align: center;
            color: #94a3b8;
            margin-bottom: 35px;
        }

        .cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
        }

        .card {
            background: #142138;
            border: 1px solid #263b59;
            border-radius: 14px;
            padding: 25px;
            transition: 0.3s;
        }

        .card:hover {
            transform: translateY(-6px);
            border-color: #38bdf8;
        }

        .card .icon {
            font-size: 32px;
            margin-bottom: 15px;
        }

        .card h3 {
            margin-bottom: 10px;
            color: #7dd3fc;
        }

        .card p {
            color: #aab8cb;
            font-size: 14px;
        }

        .status {
            margin-top: 35px;
            padding: 25px;
            background: #142138;
            border: 1px solid #263b59;
            border-radius: 14px;
            text-align: center;
        }

        .online {
            color: #4ade80;
            font-weight: bold;
        }

        .dot {
            display: inline-block;
            width: 9px;
            height: 9px;
            background: #4ade80;
            border-radius: 50%;
            margin-right: 8px;
            box-shadow: 0 0 10px #4ade80;
        }

        .pipeline {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 25px;
        }

        .pipeline span {
            background: #1e3452;
            border: 1px solid #345477;
            padding: 12px 18px;
            border-radius: 8px;
            color: #bae6fd;
            font-size: 13px;
        }

        footer {
            text-align: center;
            padding: 25px;
            margin-top: 40px;
            background: #111c32;
            border-top: 1px solid #26344d;
            color: #94a3b8;
            font-size: 13px;
        }

        @media (max-width: 600px) {
            header {
                flex-direction: column;
                gap: 12px;
            }

            nav a {
                margin: 0 8px;
            }

            .hero {
                padding-top: 60px;
            }
        }
    </style>
</head>

<body>

    <header>
        <div class="logo">⚡ DevOps Hub</div>

        <nav>
            <a href="#home">Home</a>
            <a href="#services">Technology</a>
            <a href="#pipeline">Pipeline</a>
            <a href="/health">Health API</a>
        </nav>
    </header>

    <section class="hero" id="home">
        <div class="tag">🚀 AUTOMATE • BUILD • DEPLOY</div>

        <h1>Welcome to <span>DevOps Hub</span></h1>

        <p>
            Building, testing and deploying modern applications
            using automation, containers and Kubernetes.
            One pipeline, faster delivery, better reliability.
        </p>

        <a href="#pipeline" class="button">Explore Our Pipeline →</a>
    </section>

    <section class="container" id="services">
        <h2 class="section-title">Our Technology Stack</h2>
        <p class="section-subtitle">
            Tools powering our application development and deployment.
        </p>

        <div class="cards">

            <div class="card">
                <div class="icon">💻</div>
                <h3>Node.js</h3>
                <p>
                    Backend application built using Node.js and Express.
                    Provides fast and reliable REST API services.
                </p>
            </div>

            <div class="card">
                <div class="icon">🔄</div>
                <h3>GitHub Actions</h3>
                <p>
                    Automated CI/CD pipeline for source code,
                    dependency installation and application testing.
                </p>
            </div>

            <div class="card">
                <div class="icon">🐳</div>
                <h3>Docker</h3>
                <p>
                    Package the application and dependencies
                    into portable and lightweight containers.
                </p>
            </div>

            <div class="card">
                <div class="icon">☸️</div>
                <h3>Kubernetes</h3>
                <p>
                    Manage application containers, replicas,
                    services and deployment availability.
                </p>
            </div>

        </div>
    </section>

    <section class="container" id="pipeline">
        <h2 class="section-title">CI/CD Workflow</h2>
        <p class="section-subtitle">
            From source code to container deployment.
        </p>

        <div class="pipeline">
            <span>📁 Git Push</span>
            <span>→</span>
            <span>⚙️ GitHub Actions</span>
            <span>→</span>
            <span>🧪 Testing</span>
            <span>→</span>
            <span>🐳 Docker Build</span>
            <span>→</span>
            <span>☸️ Kubernetes</span>
        </div>

        <div class="status">
            <h3>Application Status</h3>
            <p style="margin-top: 12px;">
                <span class="dot"></span>
                <span class="online">Application is running</span>
            </p>
            <p style="color: #94a3b8; margin-top: 8px;">
                Powered by Node.js + Express
            </p>
        </div>
    </section>

    <footer>
        <p>© 2026 DevOps Hub | Built with Node.js, Docker & Kubernetes</p>
        <p>Learning • Automating • Deploying</p>
    </footer>

</body>
</html>
    `);
});

// Health Check API
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        application: 'devops-demo',
        technology: 'Node.js + Express',
        environment: 'Development',
        timestamp: new Date().toISOString()
    });
});

module.exports = app;
