import React, { useState, useEffect, useMemo } from 'react';

// Constants
const TIERS = [
  "Big Tech",
  "Quant/HFT",
  "Banks & Fintech",
  "Indian Unicorns",
  "Global R&D",
  "Semiconductor/Hardware"
];

const HIRING_TYPES = [
  "Internship",
  "Fresher/Full-Time",
  "Both"
];

const STATUSES = [
  "Not Checked",
  "Checked – No Openings",
  "Open Role Found",
  "Applied",
  "Referral Sent",
  "Interview",
  "Offer",
  "Rejected"
];

// Predefined companies data
const PREDEFINED_COMPANIES = [
  // Big Tech
  { name: "Google", tier: "Big Tech" },
  { name: "Microsoft", tier: "Big Tech" },
  { name: "Amazon", tier: "Big Tech" },
  { name: "Adobe", tier: "Big Tech" },
  { name: "Salesforce", tier: "Big Tech" },
  { name: "Uber", tier: "Big Tech" },
  { name: "Atlassian", tier: "Big Tech" },
  { name: "ServiceNow", tier: "Big Tech" },
  { name: "Walmart Global Tech", tier: "Big Tech" },
  { name: "LinkedIn", tier: "Big Tech" },
  { name: "Meta", tier: "Big Tech" },
  { name: "Netflix", tier: "Big Tech" },
  // Quant/HFT
  { name: "DE Shaw", tier: "Quant/HFT" },
  { name: "Jane Street", tier: "Quant/HFT" },
  { name: "Optiver", tier: "Quant/HFT" },
  { name: "Graviton Research Capital", tier: "Quant/HFT" },
  { name: "Tower Research Capital", tier: "Quant/HFT" },
  { name: "Squarepoint Capital", tier: "Quant/HFT" },
  { name: "Millennium", tier: "Quant/HFT" },
  { name: "Citadel Securities", tier: "Quant/HFT" },
  { name: "Two Sigma", tier: "Quant/HFT" },
  { name: "WorldQuant", tier: "Quant/HFT" },
  { name: "Da Vinci Derivatives", tier: "Quant/HFT" },
  { name: "IMC Trading", tier: "Quant/HFT" },
  // Banks & Fintech
  { name: "Goldman Sachs", tier: "Banks & Fintech" },
  { name: "JPMorgan Chase", tier: "Banks & Fintech" },
  { name: "Morgan Stanley", tier: "Banks & Fintech" },
  { name: "Barclays", tier: "Banks & Fintech" },
  { name: "Deutsche Bank", tier: "Banks & Fintech" },
  { name: "American Express", tier: "Banks & Fintech" },
  { name: "Visa", tier: "Banks & Fintech" },
  { name: "Mastercard", tier: "Banks & Fintech" },
  { name: "PayPal", tier: "Banks & Fintech" },
  { name: "Stripe", tier: "Banks & Fintech" },
  // Indian Unicorns
  { name: "Flipkart", tier: "Indian Unicorns" },
  { name: "Swiggy", tier: "Indian Unicorns" },
  { name: "Zomato", tier: "Indian Unicorns" },
  { name: "PhonePe", tier: "Indian Unicorns" },
  { name: "Razorpay", tier: "Indian Unicorns" },
  { name: "CRED", tier: "Indian Unicorns" },
  { name: "Meesho", tier: "Indian Unicorns" },
  { name: "Groww", tier: "Indian Unicorns" },
  { name: "Zepto", tier: "Indian Unicorns" },
  { name: "Cult.fit", tier: "Indian Unicorns" },
  { name: "Postman", tier: "Indian Unicorns" },
  { name: "Freshworks", tier: "Indian Unicorns" },
  { name: "Zoho", tier: "Indian Unicorns" },
  { name: "Innovaccer", tier: "Indian Unicorns" },
  { name: "Chargebee", tier: "Indian Unicorns" },
  { name: "BrowserStack", tier: "Indian Unicorns" },
  { name: "CleverTap", tier: "Indian Unicorns" },
  { name: "Darwinbox", tier: "Indian Unicorns" },
  { name: "Urban Company", tier: "Indian Unicorns" },
  { name: "Dream11", tier: "Indian Unicorns" },
  { name: "Ola", tier: "Indian Unicorns" },
  { name: "Paytm", tier: "Indian Unicorns" },
  { name: "PolicyBazaar", tier: "Indian Unicorns" },
  { name: "Nykaa", tier: "Indian Unicorns" },
  { name: "BharatPe", tier: "Indian Unicorns" },
  { name: "Slice", tier: "Indian Unicorns" },
  { name: "Jupiter Money", tier: "Indian Unicorns" },
  { name: "Khatabook", tier: "Indian Unicorns" },
  { name: "Vedantu", tier: "Indian Unicorns" },
  { name: "Unacademy", tier: "Indian Unicorns" },
  { name: "upGrad", tier: "Indian Unicorns" },
  { name: "Byju's", tier: "Indian Unicorns" },
  { name: "MPL", tier: "Indian Unicorns" },
  { name: "Games24x7", tier: "Indian Unicorns" },
  { name: "Licious", tier: "Indian Unicorns" },
  { name: "Rebel Foods", tier: "Indian Unicorns" },
  { name: "Delhivery", tier: "Indian Unicorns" },
  { name: "Blinkit", tier: "Indian Unicorns" },
  // Global R&D
  { name: "SAP Labs", tier: "Global R&D" },
  { name: "VMware", tier: "Global R&D" },
  { name: "Cisco", tier: "Global R&D" },
  { name: "Intuit", tier: "Global R&D" },
  { name: "Airbnb", tier: "Global R&D" },
  { name: "Twilio", tier: "Global R&D" },
  { name: "Nutanix", tier: "Global R&D" },
  { name: "Rubrik", tier: "Global R&D" },
  { name: "Databricks", tier: "Global R&D" },
  { name: "Confluent", tier: "Global R&D" },
  { name: "Splunk", tier: "Global R&D" },
  { name: "Dropbox", tier: "Global R&D" },
  { name: "Pinterest", tier: "Global R&D" },
  { name: "ThoughtSpot", tier: "Global R&D" },
  { name: "Walmart Labs", tier: "Global R&D" },
  { name: "Target India", tier: "Global R&D" },
  { name: "Nvidia", tier: "Global R&D" },
  { name: "Autodesk", tier: "Global R&D" },
  { name: "Juniper Networks", tier: "Global R&D" },
  { name: "F5 Networks", tier: "Global R&D" },
  { name: "Arista Networks", tier: "Global R&D" },
  { name: "Palo Alto Networks", tier: "Global R&D" },
  { name: "Gojek/GoTo", tier: "Global R&D" },
  // Semiconductor/Hardware
  { name: "Qualcomm", tier: "Semiconductor/Hardware" },
  { name: "Intel", tier: "Semiconductor/Hardware" },
  { name: "AMD", tier: "Semiconductor/Hardware" },
  { name: "Texas Instruments", tier: "Semiconductor/Hardware" },
  { name: "Samsung R&D Institute India", tier: "Semiconductor/Hardware" }
];

const getStatusColor = (status) => {
  switch (status) {
    case 'Not Checked': return 'status-not-checked';
    case 'Checked – No Openings': return 'status-checked-no-openings';
    case 'Open Role Found': return 'status-open-role-found';
    case 'Applied': return 'status-applied';
    case 'Referral Sent': return 'status-referral-sent';
    case 'Interview': return 'status-interview';
    case 'Offer': return 'status-offer';
    case 'Rejected': return 'status-rejected';
    default: return '';
  }
};

const getHiringTypeBadge = (type) => {
  switch (type) {
    case 'Internship': return 'hiring-internship';
    case 'Fresher/Full-Time': return 'hiring-fresher';
    case 'Both': return 'hiring-both';
    default: return '';
  }
};

const getHiringTypeIcon = (type) => {
  switch (type) {
    case 'Internship': return '🎓';
    case 'Fresher/Full-Time': return '💼';
    case 'Both': return '🎓💼';
    default: return '';
  }
};

function App() {
  // State
  const [companies, setCompanies] = useState([]);
  const [view, setView] = useState('dashboard'); // dashboard, directory, tracker
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilters, setTierFilters] = useState([]);
  const [hiringTypeFilters, setHiringTypeFilters] = useState([]);
  const [statusFilters, setStatusFilters] = useState([]);
  const [sortBy, setSortBy] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [showInternshipStats, setShowInternshipStats] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Load from localStorage on initial render
  useEffect(() => {
    const saved = localStorage.getItem('sdeCareerTracker');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure each company has all required fields with defaults
        setCompanies(parsed.map(company => ({
          ...company,
          id: company.id || Date.now() + Math.random(),
          tier: company.tier || TIERS[0],
          hiringType: company.hiringType || HIRING_TYPES[2],
          careersUrl: company.careersUrl || '',
          jobPortalLinks: Array.isArray(company.jobPortalLinks) ? company.jobPortalLinks : [],
          status: company.status || STATUSES[0],
          roleTitle: company.roleTitle || '',
          location: company.location || 'Anywhere in India',
          deadline: company.deadline || '',
          resumeVersion: company.resumeVersion || '',
          recruiterName: company.recruiterName || '',
          recruiterContacted: !!company.recruiterContacted,
          dateApplied: company.dateApplied || '',
          notes: company.notes || ''
        })));
      } catch (e) {
        console.error('Failed to parse saved data', e);
        initializeCompanies();
      }
    } else {
      initializeCompanies();
    }
  }, []);

  // Save to localStorage whenever companies change
  useEffect(() => {
    localStorage.setItem('sdeCareerTracker', JSON.stringify(companies));
  }, [companies]);

  // Initialize with predefined companies
  function initializeCompanies() {
    const initialized = PREDEFINED_COMPANIES.map((company, index) => ({
      id: Date.now() + index,
      ...company,
      hiringType: HIRING_TYPES[2], // Both
      careersUrl: '',
      jobPortalLinks: [],
      status: STATUSES[0], // Not Checked
      roleTitle: '',
      location: 'Anywhere in India',
      deadline: '',
      resumeVersion: '',
      recruiterName: '',
      recruiterContacted: false,
      dateApplied: '',
      notes: ''
    }));
    setCompanies(initialized);
  }


  // Filtered and sorted companies
  const filteredAndSortedCompanies = useMemo(() => {
    let result = [...companies];

    // Apply search
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(company =>
        company.name.toLowerCase().includes(term)
      );
    }

    // Apply tier filters
    if (tierFilters.length > 0) {
      result = result.filter(company =>
        tierFilters.includes(company.tier)
      );
    }

    // Apply hiring type filters
    if (hiringTypeFilters.length > 0) {
      result = result.filter(company =>
        hiringTypeFilters.includes(company.hiringType)
      );
    }

    // Apply status filters
    if (statusFilters.length > 0) {
      result = result.filter(company =>
        statusFilters.includes(company.status)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      let valueA, valueB;

      switch (sortBy) {
        case 'name':
          valueA = a.name.toLowerCase();
          valueB = b.name.toLowerCase();
          break;
        case 'tier':
          valueA = a.tier;
          valueB = b.tier;
          break;
        case 'status': {
          // Define status order for sorting
          const statusOrder = {
            "Not Checked": 0,
            "Checked – No Openings": 1,
            "Open Role Found": 2,
            "Applied": 3,
            "Referral Sent": 4,
            "Interview": 5,
            "Offer": 6,
            "Rejected": 7
          };
          valueA = statusOrder[a.status] || 0;
          valueB = statusOrder[b.status] || 0;
          break;
        }
        case 'dateApplied':
          valueA = new Date(a.dateApplied || 0).getTime();
          valueB = new Date(b.dateApplied || 0).getTime();
          break;
        default:
          valueA = a.name.toLowerCase();
          valueB = b.name.toLowerCase();
      }

      if (valueA < valueB) return sortDirection === 'asc' ? -1 : 1;
      if (valueA > valueB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [
    companies,
    searchTerm,
    tierFilters,
    hiringTypeFilters,
    statusFilters,
    sortBy,
    sortDirection
  ]);

  // Statistics
  const stats = useMemo(() => {
    const total = companies.length;
    const checked = companies.filter(c => c.status !== 'Not Checked').length;
    const openRoles = companies.filter(c => c.status === 'Open Role Found').length;
    const applications = companies.filter(c => c.status === 'Applied').length;
    const referrals = companies.filter(c => c.status === 'Referral Sent').length;
    const interviews = companies.filter(c => c.status === 'Interview').length;
    const offers = companies.filter(c => c.status === 'Offer').length;

    // Internship vs Fresher stats
    const internshipStats = {
      total: companies.filter(c => c.hiringType === 'Internship' || c.hiringType === 'Both').length,
      checked: companies.filter(c => (c.hiringType === 'Internship' || c.hiringType === 'Both') && c.status !== 'Not Checked').length,
      openRoles: companies.filter(c => (c.hiringType === 'Internship' || c.hiringType === 'Both') && c.status === 'Open Role Found').length,
      applications: companies.filter(c => (c.hiringType === 'Internship' || c.hiringType === 'Both') && c.status === 'Applied').length,
      referrals: companies.filter(c => (c.hiringType === 'Internship' || c.hiringType === 'Both') && c.status === 'Referral Sent').length,
      interviews: companies.filter(c => (c.hiringType === 'Internship' || c.hiringType === 'Both') && c.status === 'Interview').length,
      offers: companies.filter(c => (c.hiringType === 'Internship' || c.hiringType === 'Both') && c.status === 'Offer').length
    };

    const fresherStats = {
      total: companies.filter(c => c.hiringType === 'Fresher/Full-Time' || c.hiringType === 'Both').length,
      checked: companies.filter(c => (c.hiringType === 'Fresher/Full-Time' || c.hiringType === 'Both') && c.status !== 'Not Checked').length,
      openRoles: companies.filter(c => (c.hiringType === 'Fresher/Full-Time' || c.hiringType === 'Both') && c.status === 'Open Role Found').length,
      applications: companies.filter(c => (c.hiringType === 'Fresher/Full-Time' || c.hiringType === 'Both') && c.status === 'Applied').length,
      referrals: companies.filter(c => (c.hiringType === 'Fresher/Full-Time' || c.hiringType === 'Both') && c.status === 'Referral Sent').length,
      interviews: companies.filter(c => (c.hiringType === 'Fresher/Full-Time' || c.hiringType === 'Both') && c.status === 'Interview').length,
      offers: companies.filter(c => (c.hiringType === 'Fresher/Full-Time' || c.hiringType === 'Both') && c.status === 'Offer').length
    };

    return {
      total,
      checked,
      openRoles,
      applications,
      referrals,
      interviews,
      offers,
      internship: internshipStats,
      fresher: fresherStats
    };
  }, [companies]);

  // Companies needing attention (deadline within 7 days)
  const companiesNeedingAttention = useMemo(() => {
    const now = new Date();
    const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    return companies
      .filter(company => {
        if (!company.deadline) return false;
        const deadline = new Date(company.deadline);
        return deadline >= now && deadline <= sevenDaysLater;
      })
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  }, [companies]);

  // Application Tracker data (Applied or further)
  const applicationTrackerData = useMemo(() => {
    return companies.filter(company =>
      ['Applied', 'Referral Sent', 'Interview', 'Offer'].includes(company.status)
    );
  }, [companies]);

  // Event handlers
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleTierToggle = (tier) => {
    setTierFilters(prev =>
      prev.includes(tier)
        ? prev.filter(t => t !== tier)
        : [...prev, tier]
    );
  };

  const handleHiringTypeToggle = (type) => {
    setHiringTypeFilters(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleStatusToggle = (status) => {
    setStatusFilters(prev =>
      prev.includes(status)
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };

  const handleSortChange = (field) => {
    if (sortBy === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDirection('asc');
    }
  };

  const handleViewChange = (newView) => {
    setView(newView);
    // Reset selection when changing views
    if (newView !== 'directory') {
      setSelectedCompanyId(null);
      setEditMode(false);
    }
  };

  const handleMarkAsChecked = (id) => {
    setCompanies(prev =>
      prev.map(company =>
        company.id === id
          ? { ...company, status: 'Checked – No Openings' }
          : company
      )
    );
  };


  const handleEditCompany = (id) => {
    setSelectedCompanyId(id);
    setEditMode(true);
    setView('directory');
  };

  const handleDeleteCompany = (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      setCompanies(prev => prev.filter(company => company.id !== id));
      if (selectedCompanyId === id) {
        setSelectedCompanyId(null);
        setEditMode(false);
      }
    }
  };

  const handleSaveCompany = (companyData) => {
    setCompanies(prev => {
      const existingIndex = prev.findIndex(c => c.id === selectedCompanyId);
      if (existingIndex >= 0) {
        // Update existing
        return prev.map((company, index) =>
          index === existingIndex
            ? { ...company, ...companyData, id: company.id }
            : company
        );
      } else {
        // Add new
        return [
          ...prev,
          {
            ...companyData,
            id: Date.now() + Math.random() // Generate ID
          }
        ];
      }
    });
    setSelectedCompanyId(null);
    setEditMode(false);
  };

  const handleCancelEdit = () => {
    setSelectedCompanyId(null);
    setEditMode(false);
  };

  const handleResetAll = () => {
    if (window.confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      localStorage.removeItem('sdeCareerTracker');
      initializeCompanies();
      setView('dashboard');
      setSelectedCompanyId(null);
      setEditMode(false);
      setSearchTerm('');
      setTierFilters([]);
      setHiringTypeFilters([]);
      setStatusFilters([]);
      setSortBy('name');
      setSortDirection('asc');
    }
  };

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedDark = localStorage.getItem('darkMode') === 'true';
    if (savedDark) {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  }, []);

  // watch for darkMode changes to update localStorage and class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  // Render views
  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard
          stats={stats}
          companiesNeedingAttention={companiesNeedingAttention}
          onViewChange={handleViewChange}
          showInternshipStats={showInternshipStats}
          setShowInternshipStats={setShowInternshipStats}
          onResetAll={handleResetAll}
        />;
      case 'directory':
        return <CompanyDirectory
          companies={filteredAndSortedCompanies}
          tiers={TIERS}
          hiringTypes={HIRING_TYPES}
          statuses={STATUSES}
          selectedCompanyId={selectedCompanyId}
          editMode={editMode}
          onViewChange={handleViewChange}
          onMarkAsChecked={handleMarkAsChecked}
          onEditCompany={handleEditCompany}
          onDeleteCompany={handleDeleteCompany}
          onSaveCompany={handleSaveCompany}
          onCancelEdit={handleCancelEdit}
          onSearchChange={handleSearchChange}
          onTierToggle={handleTierToggle}
          onHiringTypeToggle={handleHiringTypeToggle}
          onStatusToggle={handleStatusToggle}
          onSortChange={handleSortChange}
          sortBy={sortBy}
          sortDirection={sortDirection}
          searchTerm={searchTerm}
          tierFilters={tierFilters}
          hiringTypeFilters={hiringTypeFilters}
          statusFilters={statusFilters}
        />;
      case 'tracker':
        return <ApplicationTracker
          companies={applicationTrackerData}
          onViewChange={handleViewChange}
        />;
      default:
        return <div>Unknown view</div>;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <header className="app-header">
        <div className="container">
          <h1>SDE Career Tracker</h1>
          <div className="header-actions">
            <button onClick={() => handleViewChange('dashboard')} className={`${view === 'dashboard' ? 'active' : ''}`}>
              Dashboard
            </button>
            <button onClick={() => handleViewChange('directory')} className={`${view === 'directory' ? 'active' : ''}`}>
              Company Directory
            </button>
            <button onClick={() => handleViewChange('tracker')} className={`${view === 'tracker' ? 'active' : ''}`}>
              Application Tracker
            </button>
            <button onClick={handleToggleDarkMode} className="dark-mode-toggle">
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {renderView()}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>SDE Career Tracker &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}

// Dashboard Component
function Dashboard({ stats, companiesNeedingAttention, onViewChange, showInternshipStats, setShowInternshipStats, onResetAll }) {
  return (
    <div>
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Companies</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.checked}</div>
          <div className="stat-label">Checked</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.openRoles}</div>
          <div className="stat-label">Open Roles Found</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.applications}</div>
          <div className="stat-label">Applications Sent</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.referrals}</div>
          <div className="stat-label">Referrals Sent</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.interviews}</div>
          <div className="stat-label">Interviews</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.offers}</div>
          <div className="stat-label">Offers</div>
        </div>
      </div>

      <div className="progress-section">
        <h2>Progress Overview</h2>
        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${stats.total > 0 ? (stats.checked / stats.total * 100) : 0}%` }}
          ></div>
        </div>
        <p>{`${stats.checked} out of ${stats.total} companies checked (${stats.total > 0 ? Math.round(stats.checked / stats.total * 100) : 0}%)`}</p>
      </div>

      <div className="stats-toggle">
        <label>
          <input
            type="checkbox"
            checked={showInternshipStats}
            onChange={(e) => setShowInternshipStats(e.target.checked)}
          />
          Show Internship vs Fresher Breakdown
        </label>
      </div>

      {showInternshipStats && (
        <div className="comparison-stats">
          <h2>Internship Applications</h2>
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-value">{stats.internship.total}</div>
              <div className="stat-label">Total Companies</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.internship.checked}</div>
              <div className="stat-label">Checked</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.internship.openRoles}</div>
              <div className="stat-label">Open Roles Found</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.internship.applications}</div>
              <div className="stat-label">Applications Sent</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.internship.referrals}</div>
              <div className="stat-label">Referrals Sent</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.internship.interviews}</div>
              <div className="stat-label">Interviews</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.internship.offers}</div>
              <div className="stat-label">Offers</div>
            </div>
          </div>

          <h2>Fresher/Full-Time Applications</h2>
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-value">{stats.fresher.total}</div>
              <div className="stat-label">Total Companies</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.fresher.checked}</div>
              <div className="stat-label">Checked</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.fresher.openRoles}</div>
              <div className="stat-label">Open Roles Found</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.fresher.applications}</div>
              <div className="stat-label">Applications Sent</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.fresher.referrals}</div>
              <div className="stat-label">Referrals Sent</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.fresher.interviews}</div>
              <div className="stat-label">Interviews</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{stats.fresher.offers}</div>
              <div className="stat-label">Offers</div>
            </div>
          </div>
        </div>
      )}

      <div className="attention-section">
        <h2>Companies Needing Attention (Deadlines in 7 Days)</h2>
        {companiesNeedingAttention.length > 0 ? (
          <ul className="attention-list">
            {companiesNeedingAttention.map(company => (
              <li key={company.id}>
                <strong>{company.name}</strong> - {company.tier} - {company.hiringType}
                {company.deadline && (
                  <span> (Deadline: {new Date(company.deadline).toLocaleDateString()})</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">No upcoming deadlines in the next 7 days.</p>
        )}
      </div>

      <div className="action-buttons">
        <button onClick={() => onViewChange('directory')}>
          Manage Companies
        </button>
        <button onClick={() => onViewChange('tracker')}>
          View Applications
        </button>
        <button onClick={onResetAll} className="danger">
          Reset All Data
        </button>
      </div>
    </div>
  );
}

// Company Directory Component
function CompanyDirectory({
  companies,
  tiers,
  hiringTypes,
  statuses,
  selectedCompanyId,
  editMode,
  onViewChange,
  onMarkAsChecked,
  onEditCompany,
  onDeleteCompany,
  onSaveCompany,
  onCancelEdit,
  onSearchChange,
  onTierToggle,
  onHiringTypeToggle,
  onStatusToggle,
  onSortChange,
  sortBy,
  sortDirection,
  searchTerm,
  tierFilters,
  hiringTypeFilters,
  statusFilters,
}) {
  // Find the company being edited
  const companyToEdit = companies.find(c => c.id === selectedCompanyId);

  return (
    <div>
      <div className="directory-header">
        <h1>Company Directory</h1>
        <div className="directory-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={onSearchChange}
            />
          </div>
          <div className="filter-group">
            <label>Tier:</label>
            <div className="filter-tags">
              {tiers.map(tier => (
                <button
                  key={tier}
                  onClick={() => onTierToggle(tier)}
                  className={tierFilters.includes(tier) ? 'active' : ''}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label>Hiring Type:</label>
            <div className="filter-tags">
              {hiringTypes.map(type => (
                <button
                  key={type}
                  onClick={() => onHiringTypeToggle(type)}
                  className={hiringTypeFilters.includes(type) ? 'active' : ''}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label>Status:</label>
            <div className="filter-tags">
              {statuses.map(status => (
                <button
                  key={status}
                  onClick={() => onStatusToggle(status)}
                  className={statusFilters.includes(status) ? 'active' : ''}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => onViewChange('dashboard')}>
            Back to Dashboard
          </button>
        </div>
      </div>

      {companies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <p>No companies match your filters. Try clearing some filters.</p>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th onClick={() => onSortChange('name')}>
                    Company
                    {sortBy === 'name' && (
                      <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th onClick={() => onSortChange('tier')}>
                    Tier
                    {sortBy === 'tier' && (
                      <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th onClick={() => onSortChange('hiringType')}>
                    Type
                    {sortBy === 'hiringType' && (
                      <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th onClick={() => onSortChange('status')}>
                    Status
                    {sortBy === 'status' && (
                      <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.map(company => (
                  <tr
                    key={company.id}
                    className={company.id === selectedCompanyId && !editMode ? 'expanded' : ''}
                  >
                    <td>
                      <strong>{company.name}</strong>
                      <span className={getHiringTypeBadge(company.hiringType)}>
                        {getHiringTypeIcon(company.hiringType)}
                      </span>
                    </td>
                    <td>{company.tier}</td>
                    <td>{company.hiringType}</td>
                    <td>
                      <span className={`status-badge ${getStatusColor(company.status)}`}>
                        {company.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      {!editMode && company.id === selectedCompanyId ? (
                        <>
                          <button onClick={() => onMarkAsChecked(company.id)}>
                            Mark as Checked
                          </button>
                          <button onClick={() => onEditCompany(company.id)}>Edit</button>
                          <button onClick={() => onDeleteCompany(company.id)}>Delete</button>
                        </>
                      ) : editMode && company.id === selectedCompanyId ? (
                        <CompanyForm
                          company={company}
                          onSave={onSaveCompany}
                          onCancel={onCancelEdit}
                          tiers={tiers}
                          hiringTypes={hiringTypes}
                          statuses={statuses}
                        />
                      ) : (
                        <button onClick={() => onEditCompany(company.id)}>Edit</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Expandable section for editing when in edit mode */}
          {editMode && companyToEdit && (
            <div className="table-details">
              <CompanyForm
                company={companyToEdit}
                onSave={onSaveCompany}
                onCancel={onCancelEdit}
                tiers={tiers}
                hiringTypes={hiringTypes}
                statuses={statuses}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Company Form Component
function CompanyForm({
  company,
  onSave,
  onCancel,
  tiers,
  hiringTypes,
  statuses
}) {
  // Form state
  const [formData, setFormData] = useState({
    name: company.name || '',
    tier: company.tier || tiers[0],
    hiringType: company.hiringType || hiringTypes[2],
    careersUrl: company.careersUrl || '',
    jobPortalLinks: Array.isArray(company.jobPortalLinks) ? [...company.jobPortalLinks] : [],
    status: company.status || statuses[0],
    roleTitle: company.roleTitle || '',
    location: company.location || 'Anywhere in India',
    deadline: company.deadline || '',
    resumeVersion: company.resumeVersion || '',
    recruiterName: company.recruiterName || '',
    recruiterContacted: !!company.recruiterContacted,
    dateApplied: company.dateApplied || '',
    notes: company.notes || ''
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle job portal links
  const handleJobPortalChange = (e) => {
    const { value } = e.target;
    if (value.trim()) {
      setFormData(prev => ({
        ...prev,
        jobPortalLinks: [...prev.jobPortalLinks, value.trim()]
      }));
      e.target.value = ''; // Clear input
    }
  };

  const removeJobPortalLink = (index) => {
    setFormData(prev => {
      const newLinks = [...prev.jobPortalLinks];
      newLinks.splice(index, 1);
      return { ...prev, jobPortalLinks: newLinks };
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate required fields
    if (!formData.name.trim()) {
      alert('Company name is required');
      return;
    }
    if (!formData.tier) {
      alert('Please select a tier');
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="company-form">
      <div className="form-header">
        <h2>{company.id ? 'Edit Company' : 'Add New Company'}</h2>
        <button type="button" onClick={onCancel} className="cancel-btn">
          Cancel
        </button>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name" className="form-label">Company Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tier" className="form-label">Tier *</label>
          <select
            id="tier"
            name="tier"
            className="form-control"
            value={formData.tier}
            onChange={handleChange}
            required
          >
            {tiers.map(tier => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="hiringType" className="form-label">Hiring Type *</label>
          <select
            id="hiringType"
            name="hiringType"
            className="form-control"
            value={formData.hiringType}
            onChange={handleChange}
            required
          >
            {hiringTypes.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="careersUrl" className="form-label">Careers URL</label>
          <input
            type="url"
            id="careersUrl"
            name="careersUrl"
            className="form-control"
            value={formData.careersUrl}
            onChange={handleChange}
            placeholder="https://careers.example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobPortalLinks" className="form-label">Job Portal Links</label>
          <div className="job-portals-input">
            <input
              type="text"
              placeholder="Add LinkedIn, Naukri, Unstop links..."
              onKeyPress={(e) => e.key === 'Enter' && handleJobPortalChange(e)}
            />
            <button type="button" onClick={(e) => {
              const input = e.target.previousElementSibling;
              if (input) handleJobPortalChange({ target: { value: input.value } });
            }}>
              Add Link
            </button>
          </div>
          {formData.jobPortalLinks.length > 0 && (
            <div className="job-portals-list">
              {formData.jobPortalLinks.map((link, index) => (
                <div key={index} className="job-portal-item">
                  <span>{link}</span>
                  <button
                    type="button"
                    onClick={() => removeJobPortalLink(index)}
                    className="remove-link"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status" className="form-label">Status</label>
          <select
            id="status"
            name="status"
            className="form-control"
            value={formData.status}
            onChange={handleChange}
          >
            {statuses.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="roleTitle" className="form-label">Role Title</label>
          <input
            type="text"
            id="roleTitle"
            name="roleTitle"
            className="form-control"
            value={formData.roleTitle}
            onChange={handleChange}
            placeholder="e.g. SDE Intern, Associate Software Engineer"
          />
        </div>

        <div className="form-group">
          <label htmlFor="location" className="form-label">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            className="form-control"
            value={formData.location}
            onChange={handleChange}
            placeholder="Anywhere in India"
          />
        </div>

        <div className="form-group">
          <label htmlFor="deadline" className="form-label">Deadline</label>
          <input
            type="date"
            id="deadline"
            name="deadline"
            className="form-control"
            value={formData.deadline}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="resumeVersion" className="form-label">Resume Version</label>
          <input
            type="text"
            id="resumeVersion"
            name="resumeVersion"
            className="form-control"
            value={formData.resumeVersion}
            onChange={handleChange}
            placeholder="e.g. v2 - backend focus"
          />
        </div>

        <div className="form-group">
          <label htmlFor="recruiterName" className="form-label">Recruiter Name</label>
          <input
            type="text"
            id="recruiterName"
            name="recruiterName"
            className="form-control"
            value={formData.recruiterName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <input
              type="checkbox"
              id="recruiterContacted"
              name="recruiterContacted"
              checked={formData.recruiterContacted}
              onChange={handleChange}
            />
            Recruiter Contacted
          </label>
        </div>

        <div className="form-group">
          <label htmlFor="dateApplied" className="form-label">Date Applied</label>
          <input
            type="date"
            id="dateApplied"
            name="dateApplied"
            className="form-control"
            value={formData.dateApplied}
            onChange={handleChange}
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="notes" className="form-label">Notes</label>
          <textarea
            id="notes"
            name="notes"
            className="form-control"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Any additional notes..."
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="save-btn">
          {company.id ? 'Update Company' : 'Add Company'}
        </button>
        <button type="button" onClick={onCancel} className="cancel-btn">
          Cancel
        </button>
      </div>
    </form>
  );
}

// Application Tracker Component
function ApplicationTracker({ companies, onViewChange }) {
  return (
    <div>
      <div className="tracker-header">
        <h1>Application Tracker</h1>
        <div className="tracker-actions">
          <button onClick={() => onViewChange('dashboard')}>
            Back to Dashboard
          </button>
          <button onClick={() => onViewChange('directory')}>
            View All Companies
          </button>
        </div>
      </div>

      {companies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <p>No applications submitted yet. Start tracking your applications!</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Hiring Type</th>
                <th>Role Title</th>
                <th>Date Applied</th>
                <th>Resume Version</th>
                <th>Recruiter Contacted</th>
                <th>Recruiter Name</th>
                <th>Current Stage</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(company => (
                <tr key={company.id}>
                  <td>
                    <strong>{company.name}</strong>
                    <span className={getHiringTypeBadge(company.hiringType)}>
                      {getHiringTypeIcon(company.hiringType)}
                    </span>
                  </td>
                  <td>{company.hiringType}</td>
                  <td>{company.roleTitle || '-'}</td>
                  <td>
                    {company.dateApplied ? (
                      new Date(company.dateApplied).toLocaleDateString()
                    ) : '-'}
                  </td>
                  <td>{company.resumeVersion || '-'}</td>
                  <td>
                    {company.recruiterContacted ? '✅ Yes' : '❌ No'}
                  </td>
                  <td>{company.recruiterName || '-'}</td>
                  <td>
                    <span className={`status-badge ${getStatusColor(company.status)}`}>
                      {company.status}
                    </span>
                  </td>
                  <td>
                    {company.notes ? (
                      <span title={company.notes}>
                        {company.notes.length > 50 ?
                          `${company.notes.substring(0, 50)}...` :
                          company.notes
                        }
                      </span>
                    ) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;