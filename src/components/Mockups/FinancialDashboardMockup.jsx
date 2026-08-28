import React from 'react';
import './Mockups.css';
import { TrendingUp, DollarSign, BarChart2, PieChart } from 'lucide-react';

const FinancialDashboardMockup = () => {
  return (
    <div className="mockup-container">
      <div className="mockup-header">
        <div className="mockup-logo"></div>
        <div className="mockup-nav"></div>
      </div>
      <div className="mockup-body">
        <div className="mockup-sidebar">
          <div className="mockup-nav-item active"></div>
          <div className="mockup-nav-item"></div>
          <div className="mockup-nav-item"></div>
          <div className="mockup-nav-item"></div>
        </div>
        <div className="mockup-content">
          <div className="mockup-title-bar">
            <div className="mockup-title">Portfolio Overview</div>
            <div className="mockup-date">YTD 2026</div>
          </div>
          <div className="mockup-stats-row">
            <div className="mockup-stat-card">
              <div className="stat-icon"><DollarSign size={16} /></div>
              <div className="stat-value">$2.4M</div>
              <div className="stat-label">Total Assets</div>
            </div>
            <div className="mockup-stat-card">
              <div className="stat-icon"><TrendingUp size={16} /></div>
              <div className="stat-value">+14.2%</div>
              <div className="stat-label">Growth</div>
            </div>
          </div>
          <div className="mockup-charts-row">
            <div className="mockup-chart-main">
              <div className="chart-bars">
                <div className="bar" style={{height: '40%'}}></div>
                <div className="bar" style={{height: '60%'}}></div>
                <div className="bar" style={{height: '50%'}}></div>
                <div className="bar" style={{height: '80%'}}></div>
                <div className="bar" style={{height: '70%'}}></div>
                <div className="bar" style={{height: '95%'}}></div>
              </div>
            </div>
            <div className="mockup-chart-side">
               <div className="pie-placeholder">
                  <PieChart size={48} color="var(--color-primary-light)" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FinancialDashboardMockup;
