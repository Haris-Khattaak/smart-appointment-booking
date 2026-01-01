import React from 'react';
import '../../styles/App.css';

function ServiceSelection({ services, selectedService, onSelect }) {
  return (
    <div className="card">
      <h2 style={styles.title}>Select Doctor Type</h2>
      <div style={styles.servicesGrid}>
        {services.map((service) => (
          <div
            key={service.id}
            style={{
              ...styles.serviceCard,
              ...(selectedService === service.id ? styles.selectedService : {})
            }}
            onClick={() => onSelect(service.id)}
          >
            <div style={styles.icon}>{service.icon}</div>
            <h3 style={styles.serviceName}>{service.name}</h3>
            <p style={styles.description}>{service.description}</p>
            <p style={styles.duration}>Duration: {service.duration} mins</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  title: {
    marginBottom: '20px',
    color: '#333',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  serviceCard: {
    padding: '20px',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  selectedService: {
    borderColor: '#007bff',
    backgroundColor: '#f0f8ff',
  },
  icon: {
    fontSize: '40px',
    marginBottom: '10px',
  },
  serviceName: {
    marginBottom: '10px',
    color: '#333',
  },
  description: {
    color: '#666',
    marginBottom: '10px',
    fontSize: '14px',
  },
  duration: {
    color: '#007bff',
    fontWeight: 'bold',
  }
};

export default ServiceSelection;