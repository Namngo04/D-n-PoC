import React, { useEffect, useState } from 'react';
import { orderApi } from '../api';
import { useAuth } from '../context/AuthContext';
import OrdersPanel from '../components/OrdersPanel';
import LoadingSpinner from '../components/LoadingSpinner';

const OrderHistoryPage = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.email) {
            orderApi.getUserOrders(user.email)
                .then(res => setOrders(Array.isArray(res.data) ? res.data : []))
                .catch(err => console.error(err))
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [user]);

    if (loading) return <LoadingSpinner />;
    return <OrdersPanel orders={orders} />;
};

export default OrderHistoryPage;