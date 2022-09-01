import React from "react";

import routes from "./routes";
import {useJumboRoutes} from "@jumbo/hooks";

const AppRoutes = () => {
    const appRoutes = useJumboRoutes(routes);
    return (
        <>
            {
                appRoutes
            }
        </>
    );
};
export default AppRoutes;
