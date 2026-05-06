import React from "react";
import clsx from "clsx";
import {
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  Divider,
  IconButton
} from "@material-ui/core";
import CssBaseline from "@material-ui/core/CssBaseline";
import MenuIcon from "@material-ui/icons/Menu";
import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import { withStyles } from "@material-ui/core/styles";
import {
  Route,
  Switch,
  HashRouter,
  withRouter,
  Redirect
} from "react-router-dom";

import About from "./About";
import CompanyDetails from "./CompanyDetails";
import Comparison from "./Comparison";
import Login from "./Login";
import NavigationBar from "./NavigationBar";
import PageNotFound from "./PageNotFound";
import Performance from "./Performance";
import Revenue from "./Revenue";
import Sectors from "./Sectors";
import SideBar from "./SideBar";
import SP500 from "./SP500";
import Top from "./Top";
import Simulation from "./Simulation";
import Main from "./Main";
import SignUp from "./SignUp";
import moment from "moment";
const drawerWidth = 300;

const styles = (theme) => ({
  root: {
    display: "flex"
  },
  appBar: {
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen
    })
  },
  appBarShift: {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: drawerWidth,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen
    })
  },
  menuButton: {
    marginRight: theme.spacing(2),
    // Ensure visible focus outline
    '&:focus-visible': {
      outline: '3px solid #0D19A3',
      outlineOffset: '2px'
    }
  },
  hide: {
    display: "none"
  },
  drawer: {
    width: drawerWidth,
    flexShrink: 0
  },
  drawerPaper: {
    width: drawerWidth
  },
  avatar: {
    width: theme.spacing(10),
    height: theme.spacing(10)
  },
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(2),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: "center"
  },
  content: {
    flexGrow: 1,
    // padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen
    }),
    marginLeft: -drawerWidth
  },
  contentShift: {
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen
    }),
    marginLeft: 0
  }
});

class Home extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      open: false
    };
    this.drawerCloseButtonRef = React.createRef();
    this.menuButtonRef = React.createRef();
  }

  componentDidMount = () => {
    console.log("Home");
    const curdate =
      localStorage.getItem("date") == null
        ? moment().format("DD-MM-YYYY")
        : localStorage.getItem("date");
    localStorage.setItem("date", curdate);
  };

  handleDrawerOpen = () => {
    this.setState({ open: true }, () => {
      // Move focus to drawer close button after open
      if (this.drawerCloseButtonRef.current) {
        this.drawerCloseButtonRef.current.focus();
      }
    });
  };

  handleDrawerClose = () => {
    this.setState({ open: false }, () => {
      // Return focus to menu button after close
      if (this.menuButtonRef.current) {
        this.menuButtonRef.current.focus();
      }
    });
  };

  modifyOpen = (e) => {
    this.setState({ open: false });
  };

  render() {
    const { classes, theme } = this.props;
    const open = this.state.open;
    let logged = JSON.parse(localStorage.getItem("logged"));

    return (
      <React.Fragment>
        <CssBaseline />
        <AppBar
          position="relative"
          className={clsx(classes.appBar, {
            [classes.appBarShift]: open
          })}
          style={{ backgroundColor: "#007A4D", color: "#FFFFFF" }}
          role="banner"
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="Open navigation drawer"
              onClick={this.handleDrawerOpen}
              edge="start"
              className={clsx(classes.menuButton, open && classes.hide)}
              ref={this.menuButtonRef}
              aria-haspopup="true"
              aria-expanded={open}
            >
              <MenuIcon aria-hidden="true" />
            </IconButton>
            <NavigationBar />
          </Toolbar>
        </AppBar>
        <div className={classes.root}>
          <Drawer
            className={classes.drawer}
            variant="persistent"
            anchor="left"
            open={open}
            classes={{
              paper: classes.drawerPaper
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation drawer"
          >
            <div
              className={classes.drawerHeader}
              style={{ backgroundColor: "#007A4D", color: "#FFFFFF" }}
            >
              <Typography variant="h2" component="h2" tabIndex={-1} id="drawer-title">
                Stock Vestor
              </Typography>
              <IconButton
                onClick={this.handleDrawerClose}
                aria-label="Close navigation drawer"
                ref={this.drawerCloseButtonRef}
              >
                {theme.direction === "ltr" ? (
                  <ChevronLeftIcon aria-hidden="true" />
                ) : (
                  <ChevronRightIcon aria-hidden="true" />
                )}
              </IconButton>
            </div>
            <Divider />
            <SideBar aria-labelledby="drawer-title" />
          </Drawer>
          <main
            className={clsx(classes.content, {
              [classes.contentShift]: open
            })}
            tabIndex={-1}
          >
            <Switch>
              <Route exact path="/" component={Main} />
              <Route exact path="/home" component={Main} />
              <Route
                exact
                path="/login"
                render={(props) => {
                  if (logged == null || logged === false) {
                    return <Login />;
                  }
                  return <Redirect to="/home" />;
                }}
              />
              <Route
                exact
                path="/signup"
                render={(props) => {
                  if (logged == null || logged === false) {
                    return <SignUp />;
                  }
                  return <Redirect to="/home" />;
                }}
              />
              <Route exact path="/about" component={About} />
              <Route
                exact
                path="/top/:num/:type"
                render={(props) => {
                  const {
                    match: {
                      params: { num, type }
                    }
                  } = props;
                  return <Top key={`num=${num}&type=${type}`} {...props} />;
                }}
              />
              <Route
                exact
                path="/sectors"
                render={(props) => {
                  return <Sectors />;
                }}
              />
              <Route
                exact
                path="/companydetails/:company"
                render={(props) => {
                  const {
                    match: {
                      params: { company }
                    }
                  } = props;
                  return (
                    <CompanyDetails key={`company=${company}`} {...props} />
                  );
                }}
              />
              <Route
                exact
                path="/revenue"
                render={(props) => {
                  return <Revenue />;
                }}
              />
              <Route
                exact
                path="/sp500"
                render={(props) => {
                  return <SP500 />;
                }}
              />
              <Route
                exact
                path="/comparison"
                render={(props) => {
                  return <Comparison />;
                }}
              />
              <Route
                exact
                path="/simulation"
                render={(props) => {
                  return <Simulation />;
                }}
              />
              <Route component={PageNotFound} />
            </Switch>
          </main>
        </div>
      </React.Fragment>
    );
  }
}
export default withStyles(styles, { withTheme: true })(withRouter(Home));