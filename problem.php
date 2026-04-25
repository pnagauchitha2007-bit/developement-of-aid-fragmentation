<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AidWatch | The Problem - Development Aid Challenges</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <div class="logo">AidWatch<span class="logo-dot">✦</span></div>
            <div class="nav-links">
                <a href="index.html">Home</a>
                <a href="problem.html" class="active">Problem</a>
                <a href="status.html">Status</a>
                <a href="existing.html">Existing Efforts</a>
                <a href="solutions.html">Solutions</a>
                <a href="dashboard.html">Dashboard</a>
            </div>
            <div class="mobile-toggle"><i class="fas fa-bars"></i></div>
        </div>
    </nav>

    <main>
        <section class="page-header">
            <h1>The Challenge</h1>
            <p>Understanding the critical gaps in global development aid</p>
        </section>

        <section class="problem-stats">
            <div class="stat-grid">
                <div class="problem-stat-card">
                    <div class="stat-value">$161B</div>
                    <div class="stat-desc">Annual development aid</div>
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="problem-stat-card">
                    <div class="stat-value">37%</div>
                    <div class="stat-desc">Lost to inefficiency</div>
                    <i class="fas fa-percent"></i>
                </div>
                <div class="problem-stat-card">
                    <div class="stat-value">5+ yrs</div>
                    <div class="stat-desc">Average reporting lag</div>
                    <i class="fas fa-clock"></i>
                </div>
                <div class="problem-stat-card">
                    <div class="stat-value">63%</div>
                    <div class="stat-desc">Lack beneficiary feedback</div>
                    <i class="fas fa-comment-slash"></i>
                </div>
            </div>
        </section>

        <section class="problem-details">
            <div class="container">
                <h2 class="section-title">Root Causes of Inefficiency</h2>
                <div class="problem-grid">
                    <div class="problem-item">
                        <i class="fas fa-database"></i>
                        <h3>Fragmented Data Systems</h3>
                        <p>Aid information is scattered across thousands of organizations using incompatible standards, making comprehensive analysis nearly impossible. Over 2,500 different reporting formats exist globally.</p>
                        <div class="problem-impact">
                            <span>Impact: <strong>35% of funds untracked</strong></span>
                        </div>
                    </div>
                    <div class="problem-item">
                        <i class="fas fa-hourglass-half"></i>
                        <h3>Delayed Reporting</h3>
                        <p>Critical data often takes 3-5 years to become publicly available, hindering real-time decision making and adaptive management. By the time data is released, project contexts have often completely changed.</p>
                        <div class="problem-impact">
                            <span>Impact: <strong>42% less effective interventions</strong></span>
                        </div>
                    </div>
                    <div class="problem-item">
                        <i class="fas fa-eye-slash"></i>
                        <h3>Lack of Transparency</h3>
                        <p>Only 22% of aid organizations provide publicly accessible, project-level financial data. Limited public access to how funds are allocated and their actual impact on communities creates accountability gaps.</p>
                        <div class="problem-impact">
                            <span>Impact: <strong>$58B annual opacity cost</strong></span>
                        </div>
                    </div>
                    <div class="problem-item">
                        <i class="fas fa-chart-simple"></i>
                        <h3>Inconsistent Metrics</h3>
                        <p>Over 150 different impact measurement frameworks exist, making it impossible to compare project effectiveness across sectors or regions. This prevents evidence-based resource allocation.</p>
                        <div class="problem-impact">
                            <span>Impact: <strong>No cross-project benchmarking</strong></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="callout">
            <div class="callout-content">
                <i class="fas fa-quote-left"></i>
                <p>"Without transparency, we cannot hold aid organizations accountable for the promises they make to the world's most vulnerable populations. The current system fails both donors and beneficiaries."</p>
                <span>— Development Watch Report 2024</span>
            </div>
        </section>

        <section class="consequences">
            <div class="container">
                <h2 class="section-title">Real-World Consequences</h2>
                <div class="consequences-grid">
                    <div class="consequence-card">
                        <div class="consequence-icon"><i class="fas fa-school"></i></div>
                        <h4>Education Gap</h4>
                        <p>42% of education aid fails to reach intended schools due to data gaps and coordination failures.</p>
                    </div>
                    <div class="consequence-card">
                        <div class="consequence-icon"><i class="fas fa-heartbeat"></i></div>
                        <h4>Health Crisis</h4>
                        <p>Over $12B in health aid annually goes unaccounted, delaying life-saving interventions.</p>
                    </div>
                    <div class="consequence-card">
                        <div class="consequence-icon"><i class="fas fa-tractor"></i></div>
                        <h4>Agricultural Stagnation</h4>
                        <p>Inefficient aid tracking has slowed rural development by an estimated 28% since 2015.</p>
                    </div>
                    <div class="consequence-card">
                        <div class="consequence-icon"><i class="fas fa-water"></i></div>
                        <h4>Water Access</h4>
                        <p>Duplication and gaps in WASH projects leave 2.2 billion people without clean water access.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="data-gap">
            <div class="container">
                <div class="gap-visualization">
                    <h3>The Data Gap Crisis</h3>
                    <div class="gap-bar-container">
                        <div class="gap-label">Funds Disbursed</div>
                        <div class="gap-bar full"><span style="width: 100%">$161B</span></div>
                        <div class="gap-label">Funds Tracked</div>
                        <div class="gap-bar partial"><span style="width: 63%">$101B</span></div>
                        <div class="gap-label">Funds with Impact Data</div>
                        <div class="gap-bar low"><span style="width: 31%">$50B</span></div>
                    </div>
                    <p class="gap-note">Only 31% of development aid has verifiable impact data available to the public.</p>
                </div>
            </div>
        </section>

        <section class="cta-section">
            <div class="cta-content">
                <h2>Ready to be part of the solution?</h2>
                <p>Join us in transforming development aid through transparency and accountability.</p>
                <a href="solutions.html" class="btn-primary">Explore Our Solutions <i class="fas fa-arrow-right"></i></a>
            </div>
        </section>
    </main>

    <footer>
        <div class="footer-content">
            <div class="footer-logo">AidWatch ✦</div>
            <p>Empowering transparent development aid worldwide</p>
            <div class="social-links">
                <a href="#"><i class="fab fa-twitter"></i></a>
                <a href="#"><i class="fab fa-linkedin"></i></a>
                <a href="#"><i class="fab fa-github"></i></a>
            </div>
        </div>
    </footer>

    <script src="js/main.js"></script>
    <style>
        /* Additional styles specific to problem.html */
        .section-title {
            text-align: center;
            font-size: 2rem;
            color: var(--maroon);
            margin-bottom: 2rem;
        }

        .problem-stat-card {
            background: white;
            padding: 2rem;
            border-radius: 1.5rem;
            text-align: center;
            min-width: 200px;
            box-shadow: var(--shadow);
            transition: all 0.2s;
            position: relative;
        }

        .problem-stat-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-hover);
        }

        .problem-stat-card i {
            font-size: 2rem;
            color: var(--pink);
            margin-top: 0.5rem;
        }

        .problem-item {
            background: white;
            padding: 2rem;
            border-radius: 1.5rem;
            transition: all 0.2s;
            position: relative;
        }

        .problem-item:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-hover);
        }

        .problem-impact {
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid var(--pink-light);
            font-size: 0.85rem;
            color: var(--gray-text);
        }

        .problem-impact strong {
            color: var(--maroon);
        }

        .consequences {
            padding: 4rem 2rem;
            background: var(--pink-bg);
        }

        .consequences-grid {
            max-width: 1280px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
        }

        .consequence-card {
            background: white;
            padding: 1.5rem;
            border-radius: 1.5rem;
            text-align: center;
            transition: all 0.2s;
        }

        .consequence-card:hover {
            transform: translateY(-3px);
            box-shadow: var(--shadow);
        }

        .consequence-icon i {
            font-size: 2rem;
            color: var(--pink);
            margin-bottom: 1rem;
        }

        .consequence-card h4 {
            color: var(--maroon);
            margin-bottom: 0.5rem;
        }

        .consequence-card p {
            color: var(--gray-text);
            font-size: 0.9rem;
        }

        .data-gap {
            padding: 4rem 2rem;
        }

        .gap-visualization {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 2rem;
            border-radius: 1.5rem;
            box-shadow: var(--shadow);
        }

        .gap-visualization h3 {
            text-align: center;
            color: var(--maroon);
            margin-bottom: 1.5rem;
        }

        .gap-bar-container {
            margin: 1rem 0;
        }

        .gap-label {
            font-weight: 600;
            color: var(--maroon-light);
            margin: 0.8rem 0 0.3rem 0;
        }

        .gap-bar {
            background: var(--pink-light);
            border-radius: 1rem;
            overflow: hidden;
            height: 40px;
            position: relative;
        }

        .gap-bar span {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding-right: 1rem;
            height: 100%;
            background: linear-gradient(90deg, var(--pink), var(--maroon));
            color: white;
            font-weight: 600;
            border-radius: 1rem;
        }

        .gap-bar.full span { width: 100%; }
        .gap-bar.partial span { width: 63%; }
        .gap-bar.low span { width: 31%; }

        .gap-note {
            text-align: center;
            margin-top: 1.5rem;
            font-style: italic;
            color: var(--gray-text);
        }

        @media (max-width: 768px) {
            .stat-grid {
                flex-direction: column;
                align-items: center;
            }
            .problem-stat-card {
                width: 100%;
                max-width: 300px;
            }
        }
    </style>
</body>
</html>