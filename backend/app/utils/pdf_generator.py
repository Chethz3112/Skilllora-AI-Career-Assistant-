import json

def generate_report_html(data: dict) -> str:
    """
    Compiles user profile, ATS, roadmap, and interview data into a stunning, printable PDF-ready HTML page.
    """
    username = data.get("username", "Candidate")
    target_role = data.get("target_role", "Software Engineer")
    ats_score = data.get("ats_percentage", 75)
    formatting = data.get("formatting_score", 80)
    grammar = data.get("grammar_score", 80)
    verbs = data.get("action_verbs_score", 75)
    achievements = data.get("quantified_achievements_score", 70)
    relevance = data.get("skill_relevance_score", 75)
    
    missing_skills = data.get("missing_skills", [])
    suggestions = data.get("suggestions", [])
    
    interview_score = data.get("interview_overall", "N/A")
    roadmap_html = data.get("roadmap_markdown", "Roadmap details not compiled yet.")
    
    # HTML template with modern styling suitable for printing to PDF
    html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Skillora AI Career Performance Report - {username}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        body {{
            font-family: 'Inter', sans-serif;
            color: #1e293b;
            background-color: #ffffff;
            margin: 0;
            padding: 40px;
            line-height: 1.6;
        }}
        
        .header {{
            border-bottom: 3px solid #6366f1;
            padding-bottom: 20px;
            margin-bottom: 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }}
        
        .logo {{
            font-size: 28px;
            font-weight: 800;
            color: #6366f1;
            text-transform: uppercase;
            letter-spacing: 1px;
        }}
        
        .tagline {{
            font-size: 12px;
            color: #64748b;
            margin-top: 4px;
        }}
        
        .title-block {{
            text-align: right;
        }}
        
        .title-block h1 {{
            margin: 0;
            font-size: 22px;
            color: #0f172a;
        }}
        
        .title-block p {{
            margin: 5px 0 0 0;
            color: #64748b;
            font-size: 14px;
        }}
        
        .grid-2 {{
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            margin-bottom: 40px;
        }}
        
        .card {{
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 24px;
            background: #f8fafc;
        }}
        
        .card-title {{
            font-size: 18px;
            font-weight: 700;
            color: #0f172a;
            margin-top: 0;
            margin-bottom: 15px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 10px;
        }}
        
        .score-circle {{
            width: 120px;
            height: 120px;
            border-radius: 50%;
            background: conic-gradient(#6366f1 {ats_score * 3.6}deg, #e2e8f0 0deg);
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0 auto 20px auto;
            position: relative;
        }}
        
        .score-inner {{
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: #ffffff;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-weight: 800;
            font-size: 28px;
            color: #0f172a;
        }}
        
        .score-label {{
            font-size: 10px;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-top: 2px;
        }}
        
        .metric-bar {{
            margin-bottom: 12px;
        }}
        
        .metric-info {{
            display: flex;
            justify-content: space-between;
            font-size: 13px;
            font-weight: 500;
            margin-bottom: 4px;
        }}
        
        .bar-outer {{
            height: 8px;
            background: #e2e8f0;
            border-radius: 4px;
            overflow: hidden;
        }}
        
        .bar-inner {{
            height: 100%;
            background: #6366f1;
            border-radius: 4px;
        }}
        
        .pill {{
            display: inline-block;
            background: #e0e7ff;
            color: #4f46e5;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            margin-right: 8px;
            margin-bottom: 8px;
        }}
        
        ul {{
            margin: 0;
            padding-left: 20px;
        }}
        
        li {{
            margin-bottom: 8px;
            font-size: 14px;
        }}
        
        .full-width {{
            margin-bottom: 40px;
        }}
        
        .roadmap-section {{
            white-space: pre-line;
            font-size: 14px;
            color: #334155;
            background: #f8fafc;
            padding: 25px;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
        }}
        
        .footer {{
            text-align: center;
            font-size: 12px;
            color: #94a3b8;
            margin-top: 60px;
            border-top: 1px solid #e2e8f0;
            padding-top: 20px;
        }}
        
        @media print {{
            body {{
                padding: 0;
            }}
            .no-print {{
                display: none;
            }}
        }}
    </style>
</head>
<body>
    <div class="header">
        <div>
            <div class="logo">Skillora AI</div>
            <div class="tagline">AI-POWERED CAREER ASSISTANT PLATFORM</div>
        </div>
        <div class="title-block">
            <h1>Career Performance Report</h1>
            <p>Candidate: {username} | Role: {target_role}</p>
        </div>
    </div>
    
    <div class="grid-2">
        <div class="card">
            <div class="card-title">ATS Resume Score</div>
            <div class="score-circle">
                <div class="score-inner">
                    {ats_score}%
                    <span class="score-label">ATS Score</span>
                </div>
            </div>
            
            <div class="metric-bar">
                <div class="metric-info"><span>Formatting</span><span>{formatting}%</span></div>
                <div class="bar-outer"><div class="bar-inner" style="width: {formatting}%"></div></div>
            </div>
            <div class="metric-bar">
                <div class="metric-info"><span>Grammar & Typos</span><span>{grammar}%</span></div>
                <div class="bar-outer"><div class="bar-inner" style="width: {grammar}%"></div></div>
            </div>
            <div class="metric-bar">
                <div class="metric-info"><span>Action Verbs</span><span>{verbs}%</span></div>
                <div class="bar-outer"><div class="bar-inner" style="width: {verbs}%"></div></div>
            </div>
            <div class="metric-bar">
                <div class="metric-info"><span>Quantified Metrics</span><span>{achievements}%</span></div>
                <div class="bar-outer"><div class="bar-inner" style="width: {achievements}%"></div></div>
            </div>
            <div class="metric-bar">
                <div class="metric-info"><span>Keyword Relevance</span><span>{relevance}%</span></div>
                <div class="bar-outer"><div class="bar-inner" style="width: {relevance}%"></div></div>
            </div>
        </div>
        
        <div class="card">
            <div class="card-title">Placement Readiness</div>
            <div style="margin-bottom: 20px;">
                <strong>ATS Analysis Recommendations:</strong>
                <ul style="margin-top: 10px;">
                    {"".join(f"<li>{s}</li>" for s in suggestions)}
                </ul>
            </div>
            <div>
                <strong>Missing Critical Skills:</strong>
                <div style="margin-top: 10px;">
                    {"".join(f'<span class="pill">{skill}</span>' for skill in missing_skills)}
                </div>
            </div>
        </div>
    </div>
    
    <div class="full-width card">
        <div class="card-title">Interview Competency Evaluation</div>
        <p><strong>Overall Practice Score:</strong> {interview_score} / 10</p>
        <p style="font-size: 14px; color: #475569;">Mock interview assessments track communication clarity, structure alignment (such as STAR method execution), and technical competence. Consistent practice yields an average 35% speed improvement in technical responses.</p>
    </div>
    
    <div class="full-width">
        <h2 style="font-size: 20px; color: #0f172a; margin-bottom: 15px;">Tailored 3-Month Learning Roadmap</h2>
        <div class="roadmap-section">
            {roadmap_html}
        </div>
    </div>
    
    <div class="footer">
        Skillora AI &copy; 2026. All rights reserved. Generated dynamically for placement interview preparation.
    </div>
</body>
</html>"""
    return html_content
