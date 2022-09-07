import React, {Suspense} from "react";
import {Provider} from "react-redux";
import {BrowserRouter, Switch} from "react-router-dom";
import {QueryClient, QueryClientProvider} from "react-query";
import JumboApp from "@jumbo/components/JumboApp";
import AppLayout from "./AppLayout";
import JumboTheme from "@jumbo/components/JumboTheme";
import configureStore, {history} from './redux/store';
import JumboDialog from "@jumbo/components/JumboDialog";
import JumboDialogProvider from "@jumbo/components/JumboDialog/JumboDialogProvider";
import {SnackbarProvider} from "notistack";
import "./services/apis";
import AppProvider from "./AppProvider";
import { AppContext } from "./AppProvider";
import {config} from "./config/main";
import JumboRTL from "@jumbo/JumboRTL/JumboRTL";
import Div from "@jumbo/shared/Div";
import {CircularProgress} from "@mui/material";


import MiscDashboard from "./pages/dashboards/misc/MiscDashboard";
import CryptoDashboard from "./pages/dashboards/crypto/CryptoDashboard";



import { AuthProvider } from "./viola-context";
import AppRoute from "./AppRoute";
import routes from "./config/routes";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
        },
    },
});

const store = configureStore();

function App() {
    const test = true
    console.log('this is app context',AppContext);
    return (
        <QueryClientProvider client={queryClient}>
            <Provider store={store}>
                    <AuthProvider>
                <BrowserRouter>
                    <AppProvider>
                        <JumboApp activeLayout={config.activeLayout}>
                            <JumboTheme init={config.theme}>
                                <JumboRTL>
                                    <JumboDialogProvider>
                                        <JumboDialog/>
                                        <SnackbarProvider
                                            anchorOrigin={{
                                                vertical: 'bottom',
                                                horizontal: 'right',
                                            }}
                                            maxSnack={3}>

                                            <AppLayout>
                                                <Suspense
                                                    fallback={
                                                        <Div
                                                            sx={{
                                                                display: 'flex',
                                                                minWidth: 0,
                                                                alignItems: 'center',
                                                                alignContent: 'center',
                                                                height: '100%',
                                                            }}
                                                        >
                                                            <CircularProgress sx={{m: '-40px auto 0'}}/>
                                                        </Div>
                                                    }
                                                >
                                                <Switch>
                                                        {routes.map((route) => (
                                                                    <AppRoute
                                                                    key={route.path}
                                                                    path={route.path}
                                                                    component={route.component}
                                                                    isPrivate={route.isPrivate}
                                                                  />
                                                                ))}
                                                </Switch>
                                                </Suspense>
                                            </AppLayout>

                                        </SnackbarProvider>
                                    </JumboDialogProvider>
                                </JumboRTL>
                            </JumboTheme>
                        </JumboApp>
                    </AppProvider>
                </BrowserRouter>
                    </AuthProvider>
            </Provider>
        </QueryClientProvider>
    );
}

export default App;
