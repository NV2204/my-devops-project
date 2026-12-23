
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DevOps | CI/CD Dashboard</title>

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
            background: #f5f7fc;
            color: #172554;
            line-height: 1.6;
        }

        header {
            padding: 22px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #ffffff;
            border-bottom: 1px solid #e2e8f0;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 3px 15px rgba(30, 58, 138, 0.05);
        }

        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #1d4ed8;
            letter-spacing: 0.5px;
        }

        nav a {
            color: #475569;
            text-decoration: none;
            margin-left: 28px;
            font-size: 14px;
            transition: 0.3s;
        }

        nav a:hover {
            color: #f59e0b;
        }

        .hero {
            text-align: center;
            padding: 115px 20px 100px;
            background:
                radial-gradient(ellipse at top, #dbeafe 0%, #eff6ff 48%, #f5f7fc 90%);
            position: relative;
            overflow: hidden;
        }

        .tag {
            display: inline-block;
            background: #e0edff;
            color: #1d4ed8;
            border: 1px solid #93c5fd;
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
            color: #172554;
        }

        .hero h1 span {
            background: linear-gradient(90deg, #2563eb, #f59e0b);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }

        .hero p {
            max-width: 680px;
            margin: auto;
            color: #64748b;
            font-size: 17px;
            line-height: 1.9;
        }

        .button {
            display: inline-block;
            margin-top: 35px;
            padding: 15px 28px;
            background: linear-gradient(135deg, #2563eb, #1e40af);
            color: white;
            text-decoration: none;
            border-radius: 9px;
            font-weight: bold;
            font-size: 14px;
            box-shadow: 0 8px 25px rgba(37, 99, 235, 0.2);
            transition: 0.3s;
        }

        .button:hover {
            background: linear-gradient(135deg, #f59e0b, #ea580c);
            transform: translateY(-4px);
            box-shadow: 0 12px 30px rgba(245, 158, 11, 0.3);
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
            color: #172554;
        }

        .section-subtitle {
            text-align: center;
            color: #64748b;
            margin-bottom: 45px;
            font-size: 15px;
        }

        .cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
            gap: 22px;
        }

        .card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            padding: 30px 25px;
            transition: all 0.35s ease;
            position: relative;
            overflow: hidden;
            box-shadow: 0 5px 20px rgba(30, 58, 138, 0.04);
        }

        .card::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: linear-gradient(90deg, #2563eb, #f59e0b);
            opacity: 0;
            transition: 0.3s;
        }

        .card:hover {
            transform: translateY(-8px);
            border-color: #93c5fd;
            box-shadow: 0 15px 35px rgba(37, 99, 235, 0.12);
        }

        .card:hover::before {
            opacity: 1;
        }

        .card .icon {
            font-size: 38px;
            margin-bottom: 20px;
            background: #eff6ff;
            width: 65px;
            height: 65px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 13px;
        }

        .card h3 {
            margin-bottom: 12px;
            color: #1d4ed8;
            font-size: 19px;
        }

        .card p {
            color: #64748b;
            font-size: 14px;
            line-height: 1.8;
        }

        #pipeline {
            padding-top: 55px;
        }

        .status {
            margin-top: 45px;
            padding: 35px 20px;
            background: #ffffff;
            border: 1px solid #bfdbfe;
            border-left: 5px solid #10b981;
            border-radius: 16px;
            text-align: center;
            box-shadow: 0 8px 25px rgba(30, 58, 138, 0.05);
        }

        .status h3 {
            font-size: 22px;
            margin-bottom: 8px;
            color: #172554;
        }

        .online {
            color: #059669;
            font-weight: bold;
        }

        .dot {
            display: inline-block;
            width: 10px;
            height: 10px;
            background: #10b981;
            border-radius: 50%;
            margin-right: 9px;
            box-shadow: 0 0 12px #10b981;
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
            background: #eaf1ff;
            border: 1px solid #bfdbfe;
            padding: 14px 20px;
            border-radius: 10px;
            color: #1e40af;
            font-size: 13px;
            font-weight: 600;
            transition: 0.3s;
        }

        .pipeline span:hover {
            background: #2563eb;
            border-color: #2563eb;
            color: #ffffff;
            transform: translateY(-3px);
        }

        footer {
            text-align: center;
            padding: 35px 20px;
            margin-top: 35px;
            background: #172554;
            border-top: 1px solid #334e86;
            color: #cbd5e1;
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
