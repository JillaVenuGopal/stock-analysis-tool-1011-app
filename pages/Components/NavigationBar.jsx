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
      backgroundColor: '#2a2a2a', // high contrast background
      color: '#ffffff', // high contrast text
      outline: 'none',
      cursor: 'pointer'
    },
    outline: 'none'
  },
  largeIcon: {
    width: 60,
    height: 60,
    fontSize: 25
  },
  tooltip: {
    backgroundColor: '#f0f0f0',
    color: '#000000',
    maxWidth: 'none'
  },
  primary: {
    fontSize: 14
  },
  outline: {
    borderWidth: '2px',
    borderColor: '#ff0000 !important'
  }
});

class NavigationBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedCompany: ' '
    };
  }

  selectedCompany = (e, val) => {
    const { history } = this.props;
    if (val === null) {
      history.push('/');
      return;
    }
    this.setState({ selectedCompany: val }, () => {
      history.push('/companydetails/' + this.state.selectedCompany);
    });
  };

  componentDidMount = () => {
    console.log('NavigationBar');
  };

  render() {
    const { classes, history, theme } = this.props;
    const logged = JSON.parse(localStorage.getItem('logged'));
    let details = JSON.parse(localStorage.getItem('details')) || [];

    return (
      <React.Fragment>
        <nav aria-label="Primary navigation">
          <Grid container className={classes.root} spacing={1}>
            <Grid item xs={11}>
              <Grid container justifyContent="center" component="ul" role="menubar" aria-label="Main menu" style={{padding: 0, margin: 0, listStyle: 'none'}}>
                <Grid item className={classes.grid} component="li" role="none">
                  <NavLink
                    to="/home"
                    className={classes.link}
                    activeStyle={{ color: 'blue' }}
                    aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                    role="menuitem"
                    tabIndex={0}
                  >
                    <Typography className={classes.typography} variant="h4">
                      Home
                    </Typography>
                  </NavLink>
                </Grid>

                <Grid item className={classes.grid} component="li" role="none">
                  <NavLink
                    to="/about"
                    className={classes.link}
                    activeStyle={{ color: 'blue' }}
                    aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                    role="menuitem"
                    tabIndex={0}
                  >
                    <Typography className={classes.typography} variant="h4">
                      About
                    </Typography>
                  </NavLink>
                </Grid>

                <Tooltip
                  classes={{ tooltip: classes.tooltip }}
                  title={
                    <Typography variant="h6" className={classes.primary}>
                      to compare two or more companies
                    </Typography>
                  }
                  interactive
                  enterTouchDelay={0}
                  leaveTouchDelay={5000}
                  aria-describedby="tooltip-comparison"
                >
                  <Grid item className={classes.grid} component="li" role="none">
                    <NavLink
                      to="/comparison"
                      className={classes.link}
                      activeStyle={{ color: 'blue' }}
                      aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                      role="menuitem"
                      tabIndex={0}
                      aria-describedby="tooltip-comparison"
                    >
                      <Typography className={classes.typography} variant="h4">
                        Comparison
                      </Typography>
                    </NavLink>
                  </Grid>
                </Tooltip>

                <Tooltip
                  classes={{ tooltip: classes.tooltip }}
                  title={
                    <Typography variant="h6" className={classes.primary}>
                      to know expected returns of each company
                    </Typography>
                  }
                  interactive
                  enterTouchDelay={0}
                  leaveTouchDelay={5000}
                  aria-describedby="tooltip-simulation"
                >
                  <Grid item className={classes.grid} component="li" role="none">
                    <NavLink
                      to="/simulation"
                      className={classes.link}
                      activeStyle={{ color: 'blue' }}
                      aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                      role="menuitem"
                      tabIndex={0}
                      aria-describedby="tooltip-simulation"
                    >
                      <Typography className={classes.typography} variant="h4">
                        Simulation
                      </Typography>
                    </NavLink>
                  </Grid>
                </Tooltip>

                {logged == null || logged === false ? (
                  <Grid item className={classes.grid} component="li" role="none">
                    <NavLink
                      to="/login"
                      className={classes.link}
                      activeStyle={{ color: 'blue' }}
                      aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                      role="menuitem"
                      tabIndex={0}
                    >
                      <Typography className={classes.typography} variant="h4">
                        Sign In
                      </Typography>
                    </NavLink>
                  </Grid>
                ) : null}

                {logged == null || logged === false ? (
                  <Grid item className={classes.grid} component="li" role="none">
                    <NavLink
                      to="/signup"
                      className={classes.link}
                      activeStyle={{ color: 'blue' }}
                      aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                      role="menuitem"
                      tabIndex={0}
                    >
                      <Typography className={classes.typography} variant="h4">
                        Sign Up
                      </Typography>
                    </NavLink>
                  </Grid>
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
                            if (key === '_id' || key === 'password') {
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
                                history.push('/');
                              }}
                              aria-label="Log out"
                              tabIndex={0}
                            >
                              Log Out
                            </Button>
                          </ListItem>
                        </List>
                      }
                      enterTouchDelay={0}
                      leaveTouchDelay={5000}
                      aria-describedby="tooltip-user"
                    >
                      <IconButton
                        aria-label="User account details"
                        aria-haspopup="true"
                        aria-controls="tooltip-user"
                        tabIndex={0}
                      >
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