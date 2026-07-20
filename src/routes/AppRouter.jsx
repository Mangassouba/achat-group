import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "../components/layouts/PublicLayout.jsx";
import AdminLayout from "../components/layouts/AdminLayout.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AdminRoute from "./AdminRoute.jsx";

import Home from "../pages/public/Home.jsx";
import Catalogue from "../pages/public/Catalogue.jsx";
import ProductDetail from "../pages/public/ProductDetail.jsx";
import Panier from "../pages/public/Panier.jsx";
import Checkout from "../pages/public/Checkout.jsx";
import OrderConfirmation from "../pages/public/OrderConfirmation.jsx";
import OrderHistory from "../pages/public/OrderHistory.jsx";
import Login from "../pages/public/Login.jsx";
import Register from "../pages/public/Register.jsx";
import NotFound from "../pages/public/NotFound.jsx";

import DashboardHome from "../pages/admin/DashboardHome.jsx";
import ProductsList from "../pages/admin/ProductsList.jsx";
import CategoriesList from "../pages/admin/CategoriesList.jsx";
import OrdersList from "../pages/admin/OrdersList.jsx";
import OrderDetail from "../pages/admin/OrderDetail.jsx";
import UsersList from "../pages/admin/UsersList.jsx";
import DeliveriesList from "../pages/admin/DeliveriesList.jsx";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/produits" element={<Catalogue />} />
          <Route path="/produits/:slug" element={<ProductDetail />} />
          <Route path="/panier" element={<Panier />} />
          <Route path="/commande" element={<Checkout />} />
          <Route path="/commande/confirmation/:id" element={<OrderConfirmation />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/mes-commandes" element={<OrderHistory />} />
          </Route>
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="produits" element={<ProductsList />} />
            <Route path="categories" element={<CategoriesList />} />
            <Route path="commandes" element={<OrdersList />} />
            <Route path="commandes/:id" element={<OrderDetail />} />
            <Route path="utilisateurs" element={<UsersList />} />
            <Route path="livraisons" element={<DeliveriesList />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
