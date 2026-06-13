import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const LogsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
        
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            id: _entity?.id,timestamp: _entity?.timestamp,sourceIp: _entity?.sourceIp,destinationIp: _entity?.destinationIp,signature: _entity?.signature,severity: _entity?.severity,rawMessage: _entity?.rawMessage,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("logs").create(_data);
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Logs created successfully" });
        props.onCreateResult(result);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Logs" });
        }
        setLoading(false);
    };

    

    

    

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    

    return (
        <Dialog header="Create Logs" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="logs-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="id">_id:</label>
                <InputText id="id" className="w-full mb-3 p-inputtext-sm" value={_entity?.id} onChange={(e) => setValByKey("id", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["id"]) ? (
              <p className="m-0" key="error-id">
                {error["id"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="timestamp">timestamp:</label>
                <Calendar id="timestamp"  value={_entity?.timestamp ? new Date(_entity?.timestamp) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("timestamp", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["timestamp"]) ? (
              <p className="m-0" key="error-timestamp">
                {error["timestamp"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sourceIp">source_ip:</label>
                <InputText id="sourceIp" className="w-full mb-3 p-inputtext-sm" value={_entity?.sourceIp} onChange={(e) => setValByKey("sourceIp", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sourceIp"]) ? (
              <p className="m-0" key="error-sourceIp">
                {error["sourceIp"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="destinationIp">destination_ip:</label>
                <InputText id="destinationIp" className="w-full mb-3 p-inputtext-sm" value={_entity?.destinationIp} onChange={(e) => setValByKey("destinationIp", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["destinationIp"]) ? (
              <p className="m-0" key="error-destinationIp">
                {error["destinationIp"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="signature">signature:</label>
                <InputText id="signature" className="w-full mb-3 p-inputtext-sm" value={_entity?.signature} onChange={(e) => setValByKey("signature", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["signature"]) ? (
              <p className="m-0" key="error-signature">
                {error["signature"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="severity">severity:</label>
                <InputText id="severity" className="w-full mb-3 p-inputtext-sm" value={_entity?.severity} onChange={(e) => setValByKey("severity", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["severity"]) ? (
              <p className="m-0" key="error-severity">
                {error["severity"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="rawMessage">raw_message:</label>
                <InputText id="rawMessage" className="w-full mb-3 p-inputtext-sm" value={_entity?.rawMessage} onChange={(e) => setValByKey("rawMessage", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["rawMessage"]) ? (
              <p className="m-0" key="error-rawMessage">
                {error["rawMessage"]}
              </p>
            ) : null}
          </small>
            </div>
            <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(LogsCreateDialogComponent);
