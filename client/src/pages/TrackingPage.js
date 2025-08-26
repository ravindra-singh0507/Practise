import React, { useState, useEffect } from 'react';
import { getTrackingInsights } from '../api';
import './css/tracking.css';

const TrackingPage = () => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('insights');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const insightsResponse = await getTrackingInsights();
      console.log('=== AI INSIGHTS DEBUG ===');
      console.log('Full Response:', insightsResponse);
      console.log('Response Data:', insightsResponse.data);
      console.log('Insights Object:', insightsResponse.data.insights);
      console.log('Performance Overview:', insightsResponse.data.insights?.performanceOverview);
      console.log('========================');
      setInsights(insightsResponse.data);
    } catch (err) {
      console.error('Error fetching insights:', err);
      setError(err.response?.data?.message || 'Failed to fetch tracking data');
    } finally {
      setLoading(false);
    }
  };

  const refreshData = () => {
    fetchData();
  };

  if (loading) {
    return (
      <div className="tracking-page">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading AI insights...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tracking-page">
        <div className="error-container">
          <h2>Error Loading Data</h2>
          <p>{error}</p>
          <button className="retry-button" onClick={refreshData}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!insights) {
    return (
      <div className="tracking-page">
        <div className="data-summary">
          <h2>No AI Insights Available</h2>
          <p>📊 Statistics are calculated in real-time from your study data across multiple time intervals.</p>
          <p>Start adding study tasks to generate personalized AI insights!</p>
          <button className="retry-button" onClick={refreshData}>
            Refresh Data
          </button>
        </div>
      </div>
    );
  }

  // Extract insights from the response structure
  const aiInsights = insights;

  const getConsistencyColor = (level) => {
    switch (level) {
      case 'Easy': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'Hard': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <h1>AI Study Insights</h1>
        <p>Personalized analysis of your study patterns and recommendations</p>
        <button className="refresh-button" onClick={refreshData}>
          🔄 Refresh Insights
        </button>
      </div>

      <div className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'insights' ? 'active' : ''}`}
          onClick={() => setActiveTab('insights')}
        >
          AI Insights
        </button>
        <button
          className={`tab-button ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          Study Statistics
        </button>
      </div>

      {activeTab === 'insights' && (
        <div className="insights-container">
          {/* Performance Overview */}
          <div className="insight-card">
            <h3>📊 Performance Overview</h3>
            <div className="performance-grid">
              <div className="performance-item">
                <strong>Total Study Hours:</strong> {aiInsights.performanceOverview?.totalStudyHours || 'N/A'}
              </div>
              <div className="performance-item">
                <strong>Weekly Report:</strong> {aiInsights.performanceOverview?.weeklyReport || 'N/A'}
              </div>
              <div className="performance-item">
                <strong>Monthly Report:</strong> {aiInsights.performanceOverview?.monthlyReport || 'N/A'}
              </div>
              <div className="performance-item">
                <strong>6-Month Report:</strong> {aiInsights.performanceOverview?.sixMonthlyReport || 'N/A'}
              </div>
              <div className="performance-item">
                <strong>Yearly Report:</strong> {aiInsights.performanceOverview?.yearlyReport || 'N/A'}
              </div>
              <div className="performance-item">
                <strong>Summary:</strong> {aiInsights.performanceOverview?.summary || 'N/A'}
              </div>
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="insight-card">
            <h3>🎯 Strengths & Weaknesses</h3>
            <div className="strengths-weaknesses">
              <div className="strengths">
                <h4>Strengths:</h4>
                <ul>
                  {aiInsights.strengthsWeaknesses?.strengths?.map((strength, index) => (
                    <li key={index}>{strength}</li>
                  )) || <li>No data available</li>}
                </ul>
              </div>
              <div className="weaknesses">
                <h4>Areas for Improvement:</h4>
                <ul>
                  {aiInsights.strengthsWeaknesses?.weaknesses?.map((weakness, index) => (
                    <li key={index}>{weakness}</li>
                  )) || <li>No data available</li>}
                </ul>
              </div>
            </div>
            <p><strong>Analysis:</strong> {aiInsights.strengthsWeaknesses?.analysis || 'No analysis available'}</p>
          </div>

          {/* Productivity Insights */}
          <div className="insight-card">
            <h3>⚡ Productivity Insights</h3>
            <div className="productivity-content">
              <div className="insight-item">
                <strong>Data-Driven Insights:</strong> {aiInsights.productivityInsights?.dataDrivenInsights || 'N/A'}
              </div>
              <div className="insight-item">
                <strong>Study Patterns:</strong> {aiInsights.productivityInsights?.studyPatterns || 'N/A'}
              </div>
              <div className="insight-item">
                <strong>Recommendations:</strong> {aiInsights.productivityInsights?.recommendations || 'N/A'}
              </div>
            </div>
          </div>

          {/* Learning Efficiency */}
          <div className="insight-card">
            <h3>🧠 Learning Efficiency</h3>
            <div className="efficiency-content">
              <div className="efficiency-item">
                <strong>Retention Level:</strong> 
                <span style={{ color: getConsistencyColor(aiInsights.learningEfficiency?.retention) }}>
                  {aiInsights.learningEfficiency?.retention || 'N/A'}
                </span>
              </div>
              <div className="efficiency-item">
                <strong>Efficiency Score:</strong> {aiInsights.learningEfficiency?.efficiencyScore || 'N/A'}
              </div>
              <div className="efficiency-item">
                <strong>Improvement Areas:</strong> {aiInsights.learningEfficiency?.improvementAreas || 'N/A'}
              </div>
            </div>
          </div>

          {/* AI Feedback */}
          <div className="insight-card">
            <h3>🤖 AI Feedback</h3>
            <div className="feedback-content">
              <div className="recommendations">
                <h4>Recommendations:</h4>
                <ul>
                  {aiInsights.aiFeedback?.recommendations?.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  )) || <li>No recommendations available</li>}
                </ul>
              </div>
              <div className="strategies">
                <h4>Study Strategies:</h4>
                <p>{aiInsights.aiFeedback?.strategies || 'No strategies available'}</p>
              </div>
            </div>
          </div>

          {/* Competitive Benchmarking */}
          <div className="insight-card">
            <h3>🏆 Competitive Benchmarking</h3>
            <div className="benchmarking-content">
              <div className="benchmark-item">
                <strong>Current Rank:</strong> {aiInsights.competitiveBenchmarking?.currentRank || 'N/A'}
              </div>
              <div className="benchmark-item">
                <strong>Improvement Areas:</strong>
                <ul>
                  {aiInsights.competitiveBenchmarking?.improvementAreas?.map((area, index) => (
                    <li key={index}>{area}</li>
                  )) || <li>No areas identified</li>}
                </ul>
              </div>
              <div className="benchmark-item">
                <strong>Path to Top 1%:</strong> {aiInsights.competitiveBenchmarking?.top1PercentPath || 'N/A'}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stats' && (
        <div className="stats-container">
          <div className="stats-header">
            <h3>📈 Study Statistics</h3>
            <p>Real-time data from your study sessions</p>
          </div>
          
          {insights.dataSummary && (
            <div className="stats-grid">
              <div className="stat-card">
                <h4>Total Tasks</h4>
                <p className="stat-value">{insights.dataSummary.totalTasks || 0}</p>
              </div>
              <div className="stat-card">
                <h4>Total Study Time</h4>
                <p className="stat-value">{insights.dataSummary.totalStudyTime || 0} hours</p>
              </div>
              <div className="stat-card">
                <h4>Last Activity</h4>
                <p className="stat-value">
                  {insights.dataSummary.lastActivity 
                    ? new Date(insights.dataSummary.lastActivity).toLocaleDateString()
                    : 'N/A'
                  }
                </p>
              </div>
            </div>
          )}
          
          <div className="data-status">
            <p><strong>Data Status:</strong> {insights.hasData ? '✅ Available' : '❌ No data yet'}</p>
            <p><strong>Message:</strong> {insights.message || 'No message available'}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackingPage;
