import { withStyles } from "@material-ui/core/styles";
import {
  TextField,
  Typography,
  Grid,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Tooltip
} from "@material-ui/core";
import Autocomplete from "@material-ui/lab/Autocomplete";
import React from "react";
import { NavLink, withRouter } from "react-router-dom";
import axios from "axios";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";

const styles = (theme) => ({
  root: {
    flexGrow: 1
  },
  paper: {
    textAlign: "center",
    color: theme.palette.text.secondary
  },
  link: {
    textDecoration: "initial",
    outline: "none",
    '&:focus-visible': {
      outline: '3px solid #1976d2',
      outlineOffset: '2px'
    }
  },
  typography: {
    padding: 20
  },
  grid: {
    '&:hover, &:focus-visible': {
      backgroundColor: "#F4E4C1",
      color: "#E4C580",
      outline: 'none'
    },
    outline: 'none'
  },
  largeIcon: {
    width: 60,
    height: 60,
    fontSize: 25
  },
  tooltip: {
    backgroundColor: "#f0f0f0",
    color: "#000000",
    maxWidth: "none"
  },
  primary: {
    fontSize: 14
  },
  outline: {
    borderWidth: "2px",
    borderColor: "#ff0000 !important"
  }
});

class NavigationBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedCompany: " "
    };
  }

  selectedCompany = (e, val) => {
    const { history } = this.props;
    if (val === null) {
      history.push("/");
      return;
    }
    this.setState({ selectedCompany: val }, () => {
      history.push("/companydetails/" + this.state.selectedCompany);
    });
  };

  componentDidMount = () => {
    console.log("NavigationBar");
  };

  render() {
    const { classes, history, theme } = this.props;
    const logged = JSON.parse(localStorage.getItem("logged"));
    let details = JSON.parse(localStorage.getItem("details")) || [];

    return (
      <React.Fragment>
        <nav aria-label="Primary navigation">
          <Grid container className={classes.root} spacing={1}>
            <Grid item xs={11}>
              <Grid container justifyContent="center" component="ul" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li>
                  <NavLink
                    to="/home"
                    className={classes.link}
                    activeClassName="active"
                    aria-current={window.location.pathname === '/home' ? 'page' : undefined}
                  >
                    <Typography className={classes.typography} variant="h4" tabIndex={0}>
                      Home
                    </Typography>
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/about"
                    className={classes.link}
                    activeClassName="active"
                    aria-current={window.location.pathname === '/about' ? 'page' : undefined}
                  >
                    <Typography className={classes.typography} variant="h4" tabIndex={0}>
                      About
                    </Typography>
                  </NavLink>
                </li>

                <li>
                  <Tooltip
                    classes={{ tooltip: classes.tooltip }}
                    title={
                      <Typography variant="h6" className={classes.primary}>
                        to compare two or more companies
                      </Typography>
                    }
                    interactive
                    enterTouchDelay={0}
                    leaveTouchDelay={3000}
                    aria-describedby="tooltip-comparison"
                  >
                    <NavLink
                      to="/comparison"
                      className={classes.link}
                      activeClassName="active"
                      aria-current={window.location.pathname === '/comparison' ? 'page' : undefined}
                      tabIndex={0}
                      id="tooltip-comparison-trigger"
                    >
                      <Typography className={classes.typography} variant="h4">
                        Comparison
                      </Typography>
                    </NavLink>
                  </Tooltip>
                </li>

                <li>
                  <Tooltip
                    classes={{ tooltip: classes.tooltip }}
                    title={
                      <Typography variant="h6" className={classes.primary}>
                        to know expected returns of each company
                      </Typography>
                    }
                    interactive
                    enterTouchDelay={0}
                    leaveTouchDelay={3000}
                    aria-describedby="tooltip-simulation"
                  >
                    <NavLink
                      to="/simulation"
                      className={classes.link}
                      activeClassName="active"
                      aria-current={window.location.pathname === '/simulation' ? 'page' : undefined}
                      tabIndex={0}
                      id="tooltip-simulation-trigger"
                    >
                      <Typography className={classes.typography} variant="h4">
                        Simulation
                      </Typography>
                    </NavLink>
                  </Tooltip>
                </li>

                {logged == null || logged === false ? (
                  <li>
                    <NavLink
                      to="/login"
                      className={classes.link}
                      activeClassName="active"
                      aria-current={window.location.pathname === '/login' ? 'page' : undefined}
                    >
                      <Typography className={classes.typography} variant="h4">
                        Sign In
                      </Typography>
                    </NavLink>
                  </li>
                ) : null}

                {logged == null || logged === false ? (
                  <li>
                    <NavLink
                      to="/signup"
                      className={classes.link}
                      activeClassName="active"
                      aria-current={window.location.pathname === '/signup' ? 'page' : undefined}
                    >
                      <Typography className={classes.typography} variant="h4">
                        Sign Up
                      </Typography>
                    </NavLink>
                  </li>
                ) : null}
              </Grid>
            </Grid>

            <Grid item xs={1}>
              <Grid container justifyContent="flex-end">
                {logged === true ? (
                  <Grid item>
                    <Tooltip
                      classes={{ tooltip: classes.tooltip }}
                      interactive
                      title={
                        <List aria-label="User details and actions">
                          {Object.keys(details).map((key) => {
                            if (key === "_id" || key === "password") {
                              return null;
                            }
                            const value = details[key];
                            return (
                              <ListItem key={key}>
                                <ListItemText
                                  primary={value}
                                  classes={{ primary: classes.primary }}
                                />
                              </ListItem>
                            );
                          })}
                          <ListItem>
                            <Button
                              variant="outlined"
                              classes={{ outlined: classes.outline }}
                              onClick={() => {
                                window.localStorage.clear();
                                history.push("/");
                              }}
                              aria-label="Log Out"
                            >
                              Log Out
                            </Button>
                          </ListItem>
                        </List>
                      }
                      enterTouchDelay={0}
                      leaveTouchDelay={3000}
                      aria-describedby="tooltip-user-details"
                    >
                      <IconButton aria-label="User account details" tabIndex={0}>
                        <AccountCircleIcon className={classes.largeIcon} />
                      </IconButton>
                    </Tooltip>
                  </Grid>
                ) : null}
              </Grid>
            </Grid>
          </Grid>
        </nav>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(NavigationBar));