import React from "react";
import ProjectLayout from "../../Layouts/ProjectLayout";
import { connect } from "react-redux";
import AiInsightsPage from "./AiInsightsPage";

const AiInsightProjectLayoutPage = (props) => {
  return (
    <ProjectLayout>
      <AiInsightsPage />
    </ProjectLayout>
  );
};

const mapState = (state) => {
  const { user, isLoggedIn } = state.auth;
  return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
  alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(AiInsightProjectLayoutPage);