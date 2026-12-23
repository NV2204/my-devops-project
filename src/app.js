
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

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: Arial, sans-serif;
            background: #080d1a;
            color: #f8fafc;
            line-height: 1.6;
        }

        header {
            padding: 20px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(15, 23, 42, 0.95);
            border-bottom: 1px solid #1e293b;
            position: sticky;
            top: 0;
            z-index: 100;
            backdrop-filter: blur(15px);
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #38bdf8;
            letter-spacing: 0.5px;
        }

        nav a {
            color: #94a3b8;
            text-decoration: none;
            margin-left: 28px;
            font-size: 14px;
            transition: 0.3s;
        }

        nav a:hover {
            color: #38bdf8;
        }

        .hero {
            text-align: center;
            padding: 115px 20px 100px;
            background:
                radial-gradient(ellipse at top, #16365b 0%, #0c172c 45%, #080d1a 80%);
            position: relative;
            overflow: hidden;
        }

        .tag {
            display: inline-block;
            background: rgba(14, 165, 233, 0.10);
            color: #38bdf8;
            border: 1px solid rgba(56, 189, 248, 0.3);
            padding: 9px 20px;
            border-radius: 50px;
            font-size: 12px;
            font-weight: bold;
            letter-spacing: 1px;
            margin-bottom: 28px;
        }

        .hero h1 {
            font-size: clamp(38px, 6vw, 68px);
            line-height: 1.2;
            margin-bottom: 22px;
            font-weight: 800;
        }

        .hero h1 span {
            background: linear-gradient(90deg, #38bdf8, #818cf8);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .hero p {
            max-width: 680px;
            margin: auto;
            color: #a1aec2;
            font-size: 17px;
            line-height: 1.9;
        }

        .button {
            display: inline-block;
            margin-top: 35px;
            padding: 15px 28px;
            background: linear-gradient(135deg, #0284c7, #2563eb);
            color: white;
            text-decoration: none;
            border-radius: 9px;
            font-weight: bold;
            font-size: 14px;
            box-shadow: 0 8px 25px rgba(2, 132, 199, 0.25);
            transition: 0.3s;
        }

        .button:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 30px rgba(2, 132, 199, 0.4);
        }

        .container {
            max-width: 1150px;
            margin: auto;
            padding: 75px 25px;
        }

        .section-title {
            text-align: center;
            font-size: 32px;
            margin-bottom: 12px;
            font-weight: 700;
        }

        .section-subtitle {
            text-align: center;
            color: #8190a7;
            margin-bottom: 45px;
            font-size: 15px;
        }

        .cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
            gap: 22px;
        }

        .card {
            background: linear-gradient(145deg, #15243b, #101a2d);
            border: 1px solid #243650;
            border-radius: 16px;
            padding: 30px 25px;
            transition: all 0.35s ease;
            position: relative;
            overflow: hidden;
        }

        .card::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: linear-gradient(90deg, #38bdf8, #6366f1);
            opacity: 0;
            transition: 0.3s;
        }

        .card:hover {
            transform: translateY(-8px);
            border-color: #38bdf8;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
        }

        .card:hover::before {
            opacity: 1;
        }

        .card .icon {
            font-size: 38px;
            margin-bottom: 20px;
            background: #1d3553;
            width: 65px;
            height: 65px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 13px;
        }

        .card h3 {
            margin-bottom: 12px;
            color: #7dd3fc;
            font-size: 19px;
        }

        .card p {
            color: #a1aec2;
            font-size: 14px;
            line-height: 1.8;
        }

        #pipeline {
            padding-top: 55px;
        }

        .status {
            margin-top: 45px;
            padding: 35px 20px;
            background: linear-gradient(145deg, #142b32, #10212b);
            border: 1px solid #24514c;
            border-radius: 16px;
            text-align: center;
        }

        .status h3 {
            font-size: 22px;
            margin-bottom: 8px;
        }

        .online {
            color: #4ade80;
            font-weight: bold;
        }

        .dot {
            display: inline-block;
            width: 10px;
            height: 10px;
            background: #4ade80;
            border-radius: 50%;
            margin-right: 9px;
            box-shadow: 0 0 12px #4ade80;
        }

        .pipeline {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 13px;
            margin-top: 35px;
        }

        .pipeline span {
            background: #152942;
            border: 1px solid #315174;
            padding: 14px 20px;
            border-radius: 10px;
            color: #bae6fd;
            font-size: 13px;
            font-weight: 600;
            transition: 0.3s;
        }

        .pipeline span:hover {
            background: #1e4264;
            border-color: #38bdf8;
            transform: translateY(-3px);
        }

        footer {
            text-align: center;
            padding: 35px 20px;
            margin-top: 35px;
            background: #0e1728;
            border-top: 1px solid #1e293b;
            color: #8190a7;
            font-size: 13px;
        }

        footer p:first-child {
            margin-bottom: 7px;
        }

        @media (max-width: 600px) {
            header {
                flex-direction: column;
                gap: 15px;
            }

            nav {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 12px;
            }

            nav a {
                margin: 0 5px;
                font-size: 12px;
            }

            .hero {
                padding: 75px 20px;
            }

            .hero p {
                font-size: 15px;
            }

            .container {
                padding: 55px 20px;
            }

            .section-title {
                font-size: 26px;
            }

            .pipeline {
                gap: 9px;
            }

            .pipeline span {
                padding: 11px 13px;
                font-size: 12px;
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
