
export default function Home() {
  const questions = [
    {
      title: 'How stressed do you feel recently?',
      labels: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'],
    },
    {
      title: 'How would you rate your sleep quality?',
      labels: ['Poor', 'Below Avg', 'Average', 'Good', 'Excellent'],
    },
  ];

  return (
    <div style={{fontFamily:'Arial',background:'#f3f4f6',minHeight:'100vh',padding:'30px'}}>
      <div style={{maxWidth:'1100px',margin:'auto'}}>
        <div style={{background:'white',padding:'30px',borderRadius:'20px',marginBottom:'25px'}}>
          <h1 style={{fontSize:'42px',marginBottom:'10px'}}>MindCare AI Platform</h1>
          <p style={{color:'#666',fontSize:'18px'}}>
            AI-powered psychological assessment & counselling platform
          </p>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'20px',marginBottom:'25px'}}>
          <div style={cardStyle}>
            <p>Total Clients</p>
            <h2>128</h2>
          </div>

          <div style={cardStyle}>
            <p>Active Assessments</p>
            <h2>34</h2>
          </div>

          <div style={cardStyle}>
            <p>Generated Reports</p>
            <h2>92</h2>
          </div>
        </div>

        <div style={{background:'white',padding:'35px',borderRadius:'20px'}}>
          <h2 style={{fontSize:'32px'}}>Client Psychological Assessment Form</h2>

          <p style={{color:'#666',marginBottom:'30px'}}>
            Please answer the following questions honestly.
          </p>

          {questions.map((q, i) => (
            <div key={i} style={{marginBottom:'35px'}}>
              <h3>{q.title}</h3>

              <div style={{display:'flex',gap:'12px',flexWrap:'wrap',marginTop:'15px'}}>
                {q.labels.map((label, index) => (
                  <button
                    key={index}
                    style={{
                      width:'60px',
                      height:'60px',
                      borderRadius:'50%',
                      border:'2px solid #ccc',
                      background:'white',
                      cursor:'pointer'
                    }}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <div style={{display:'flex',gap:'18px',marginTop:'12px',flexWrap:'wrap',color:'#666'}}>
                {q.labels.map((label, idx) => (
                  <span key={idx}>{label}</span>
                ))}
              </div>
            </div>
          ))}

          <div style={{marginBottom:'30px'}}>
            <h3>Describe your current emotional state</h3>

            <textarea
              rows="6"
              placeholder="Write your thoughts here..."
              style={{
                width:'100%',
                marginTop:'15px',
                padding:'15px',
                borderRadius:'12px',
                border:'1px solid #ccc'
              }}
            />
          </div>

          <div style={{display:'flex',gap:'20px',flexWrap:'wrap'}}>
            <button style={submitBtn}>
              Submit Assessment
            </button>

            <button
              style={downloadBtn}
              onClick={() => window.print()}
            >
              Download Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background:'white',
  padding:'25px',
  borderRadius:'18px'
};

const submitBtn = {
  background:'#16a34a',
  color:'white',
  border:'none',
  padding:'15px 30px',
  borderRadius:'14px',
  fontSize:'16px',
  cursor:'pointer'
};

const downloadBtn = {
  background:'#2563eb',
  color:'white',
  border:'none',
  padding:'15px 30px',
  borderRadius:'14px',
  fontSize:'16px',
  cursor:'pointer'
};
