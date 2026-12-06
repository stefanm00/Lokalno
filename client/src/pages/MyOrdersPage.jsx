import OrderList from "../components/OrderList.jsx";

const MyOrdersPage = () => {
    return (
        <>
            <h1>Moje narudžbine</h1>
            <OrderList role="buyer" />
        </>
    );
};

export default MyOrdersPage;
