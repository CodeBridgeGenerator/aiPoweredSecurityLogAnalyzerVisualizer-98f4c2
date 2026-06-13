import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleLogsPage from "../components/app_components/LogsPage/SingleLogsPage";
import LogProjectLayoutPage from "../components/app_components/LogsPage/LogProjectLayoutPage";
import SingleAiInsightsPage from "../components/app_components/AiInsightsPage/SingleAiInsightsPage";
import AiInsightProjectLayoutPage from "../components/app_components/AiInsightsPage/AiInsightProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/logs/:singleLogsId" exact element={<SingleLogsPage />} />
<Route path="/logs" exact element={<LogProjectLayoutPage />} />
<Route path="/aiInsights/:singleAiInsightsId" exact element={<SingleAiInsightsPage />} />
<Route path="/aiInsights" exact element={<AiInsightProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
