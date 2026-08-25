import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Badge, LoadingSpinner, ErrorState, EmptyState } from '../../components/common';
import { useAuth } from '../../context/AuthContext';
import { medicationsService } from '../../services/medications';
import './medications.css';

const PrescriptionDetail = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [data, setData] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const response = await medicationsService.getAll();
            setData(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorState message={error} onRetry={loadData} />;
    if (!data.length) return <EmptyState title="No medications found" />;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>PrescriptionDetail</h1>
                <Button onClick={() => navigate('/medications/new')}>Create New</Button>
            </div>
            <div className="content-grid">
                {data.map((item) => (
                    <Card key={item.id} className="item-card">
                        <h3>{item.name || item.title || 'Item ' + item.id}</h3>
                        <p>{item.description || 'No description'}</p>
                        <div className="item-actions">
                            <Button variant="secondary" size="small" onClick={() => navigate(`/${section}/${item.id}`)}>
                                View
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default PrescriptionDetail;
