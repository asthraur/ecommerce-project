import { Link, useParams } from 'react-router';
import { Header } from '../../components/Header'
import './TrackingPage.css'
import axios from 'axios';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

export function TrackingPage({ cart }) {

    const { orderId, productId } = useParams();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const getTrackingData = async () => {
            const response = await axios.get(`/api/orders/${orderId}/?expand=products`);

            setOrder(response.data);

        }
        getTrackingData();
    }, [orderId])

    if (!order) { return null; }


    const orderProduct = order.products
        .find((product) => {
            return product.productId === productId;
        })

    const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
    const timePassedMS = dayjs().valueOf() - order.orderTimeMs;
    let deliveryPercent = (timePassedMS/totalDeliveryTimeMs) * 100;
    let deliveryDateString = "Arriving on "
    
    let isPreparing = false;
    let isShipped = false;
    let isDelivered = false;

    if(deliveryPercent >= 100) {
        deliveryPercent = 100;
        deliveryDateString = "Delivered on ";

        isPreparing = false;
        isShipped = false;
        isDelivered = true;
    } else if(deliveryPercent  < 33){
        isPreparing = true;
        isShipped = false;
        isDelivered = false;
    } else {
        isPreparing = false;
        isShipped = true;
        isDelivered = false;
    }

    return (
        <>
            <link rel="icon" type="image/svg+xml" to="tracking-favicon.png" />
            <title>Tracking</title>
            <Header cart={cart} />
            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        {deliveryDateString + dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                    </div>

                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {orderProduct.quantity}
                    </div>

                    <img className="product-image" src={orderProduct.product.image} />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing && 'current-status'}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped && 'current-status'}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivered && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{width: `${deliveryPercent}%`}}></div>
                    </div>
                </div>
            </div>
        </>
    );
}