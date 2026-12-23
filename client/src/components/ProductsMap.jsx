import { Popup } from "react-leaflet";
import { Link } from "react-router";
import { formatPrice } from "../constants.js";
import BaseMap, { MapMarker, SERBIA } from "./BaseMap.jsx";

// Oglasi sa iste lokacije idu na jedan marker
const groupByLocation = (products) => {
    const groups = {};

    for (const product of products) {
        const { lat, lng } = product.location;
        const key = `${lat.toFixed(4)},${lng.toFixed(4)}`;
        if (!groups[key]) groups[key] = [];
        groups[key].push(product);
    }

    return Object.entries(groups);
};

// Različiti prodavci sa istog markera
const getSellers = (group) => {
    const sellers = {};

    for (const product of group) {
        if (product.seller) sellers[product.seller._id] = product.seller;
    }

    return Object.values(sellers);
};

const ProductsMap = ({ products }) => {
    const points = products.map((product) => [product.location.lat, product.location.lng]);

    // Da se vide svi markeri
    const view = points.length
        ? { bounds: points, boundsOptions: { padding: [40, 40], maxZoom: 12 } }
        : SERBIA;

    return (
        <BaseMap {...view}>
            {groupByLocation(products).map(([key, group]) => (
                <MapMarker key={key} position={[group[0].location.lat, group[0].location.lng]}>
                    <Popup>
                        <strong>
                            {getSellers(group).map((seller, index) => (
                                <span key={seller._id}>
                                    {index > 0 && ", "}
                                    <Link to={`/prodavci/${seller._id}`}>{seller.name}</Link>
                                </span>
                            ))}
                        </strong>
                        <div>{group[0].city}</div>
                        {group.map((product) => (
                            <div key={product._id}>
                                <Link to={`/oglasi/${product._id}`}>{product.name}</Link>
                                {" "}({formatPrice(product)})
                            </div>
                        ))}
                    </Popup>
                </MapMarker>
            ))}
        </BaseMap>
    );
};

export default ProductsMap;
