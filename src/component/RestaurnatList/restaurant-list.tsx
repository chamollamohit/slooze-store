import { getRestaurants } from "./action";
import AddToCartBtn from "../Add-To-Cart/add-to-cart-btn";

export default async function RestaurantList() {
    // 1. Fetch data on the server
    const restaurants = await getRestaurants();
    if (restaurants.length === 0) {
        return (
            <div className="p-10 text-center bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <h3 className="text-lg font-medium text-gray-900">
                    No Restaurants Found
                </h3>
                <p className="text-gray-500">
                    We couldn&apos;t find any restaurants in your region.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant) => (
                <div
                    key={restaurant.id}
                    className="flex flex-col bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                >
                    {/* Card Header */}
                    <div className="p-5 border-b bg-slate-50 flex justify-between items-start">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">
                                {restaurant.name}
                            </h3>
                            <p className="text-xs text-gray-500 mt-1">
                                Managed by ID: ...
                                {restaurant.managerId?.slice(-4)}
                            </p>
                        </div>
                        <span
                            className={`px-2 py-1 text-xs font-bold rounded-full ${
                                restaurant.country === "INDIA"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-blue-100 text-blue-700"
                            }`}
                        >
                            {restaurant.country}
                        </span>
                    </div>

                    {/* Menu Items */}
                    <div className="p-5 flex-grow">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                            Menu
                        </h4>
                        <ul className="space-y-3">
                            {restaurant.menuItems.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex justify-between items-center text-sm group"
                                >
                                    <span className="text-gray-700 group-hover:text-black">
                                        {item.name}
                                    </span>
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono font-medium text-gray-900">
                                            ${item.price.toFixed(2)}
                                        </span>
                                        <AddToCartBtn
                                            menuItemId={item.id}
                                            restaurantId={restaurant.id}
                                            price={item.price}
                                        />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </div>
    );
}
