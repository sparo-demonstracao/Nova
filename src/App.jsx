import React, { useState } from 'react';
import Layout from './components/Layout/Layout';
import Card from './components/UI/Card';
import Button from './components/UI/Button';
import ModernInput from './components/UI/ModernInput';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);

  const handleSimulateAction = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Layout>
      <div className="dashboard-grid">
        {/* Hero / Welcome */}
        <div className="col-span-full">
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            Welcome back, Architect.
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            System status is nominal. 98% efficiency achieved.
          </p>
        </div>

        {/* Stats Row */}
        <Card title="Total Revenue">
          <div className="stat-value">$124,592.00</div>
          <div className="stat-delta positive">+14.2% from last month</div>
        </Card>
        <Card title="Active Users">
          <div className="stat-value">8,549</div>
          <div className="stat-delta positive">+5.4% new accounts</div>
        </Card>
        <Card title="Server Load">
          <div className="stat-value">34%</div>
          <div className="stat-delta neutral">Stable performance</div>
        </Card>

        {/* Main Control Panel */}
        <Card className="col-span-2" title="System Configuration">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <ModernInput label="Project Name" placeholder="Chrono Celestial" />
            <ModernInput label="API Endpoint" placeholder="https://api.chrono.dev/v1" />
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <Button
              variant="primary"
              onClick={handleSimulateAction}
              disabled={loading}
              style={{ minWidth: '120px' }}
            >
              {loading ? 'Processing...' : 'Deploy Updates'}
            </Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card title="Recent Activity">
          <ul className="activity-list">
            <li>
              <span className="dot success"></span>
              <div>
                <strong>Deployment Successful</strong>
                <span className="time">Just now</span>
              </div>
            </li>
            <li>
              <span className="dot warning"></span>
              <div>
                <strong>High Latency Warning</strong>
                <span className="time">24m ago</span>
              </div>
            </li>
            <li>
              <span className="dot primary"></span>
              <div>
                <strong>User #4928 Logged In</strong>
                <span className="time">1h ago</span>
              </div>
            </li>
            <li>
              <span className="dot accent"></span>
              <div>
                <strong>New Feature Flag Enabled</strong>
                <span className="time">3h ago</span>
              </div>
            </li>
          </ul>
        </Card>
      </div>
    </Layout>
  );
}

export default App;
