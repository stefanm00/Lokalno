import OrderList from "../components/OrderList.jsx";

const ReceivedOrdersPage = () => {
    return (
        <>
            <h1>Primljene narudžbine</h1>
            <OrderList role="seller" />
        </>
    );
};

export default ReceivedOrdersPage;
