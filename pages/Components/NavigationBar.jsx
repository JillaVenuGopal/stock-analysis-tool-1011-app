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
    '&:hover': {
      backgroundColor: '#F4E4C1',
      color: '#000000' // Changed for better contrast
    },
    '&:focus-visible': {
      outline: '3px solid #1976d2',
      outlineOffset: '2px'
    }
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
        <Grid container className={classes.root} spacing={1}>
          <Grid item xs={11}>
            <Grid container justifyContent="center">
              <Grid item className={classes.grid} tabIndex={0} role="link">
                <NavLink
                  to="/home"
                  className={classes.link}
                  activeStyle={{ color: 'blue' }}
                >
                  <Typography className={classes.typography} variant="h4">
                    Home
                  </Typography>
                </NavLink>
              </Grid>

              <Grid item className={classes.grid} tabIndex={0} role="link">
                <NavLink
                  to="/about"
                  className={classes.link}
                  activeStyle={{ color: 'blue' }}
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
              >
                <Grid item className={classes.grid} tabIndex={0} role="link">
                  <NavLink
                    to="/comparison"
                    className={classes.link}
                    activeStyle={{ color: 'blue' }}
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
              >
                <Grid item className={classes.grid} tabIndex={0} role="link">
                  <NavLink
                    to="/simulation"
                    className={classes.link}
                    activeStyle={{ color: 'blue' }}
                  >
                    <Typography className={classes.typography} variant="h4">
                      Simulation
                    </Typography>
                  </NavLink>
                </Grid>
              </Tooltip>

              {logged == null || logged === false ? (
                <Grid item className={classes.grid} tabIndex={0} role="link">
                  <NavLink
                    to="/login"
                    className={classes.link}
                    activeStyle={{ color: 'blue' }}
                  >
                    <Typography className={classes.typography} variant="h4">
                      Sign In
                    </Typography>
                  </NavLink>
                </Grid>
              ) : null}

              {logged == null || logged === false ? (
                <Grid item className={classes.grid} tabIndex={0} role="link">
                  <NavLink
                    to="/signup"
                    className={classes.link}
                    activeStyle={{ color: 'blue' }}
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
                      <List>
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
                            aria-label="Log Out"
                          >
                            Log Out
                          </Button>
                        </ListItem>
                      </List>
                    }
                  >
                    <IconButton aria-label="User account details">
                      <AccountCircleIcon className={classes.largeIcon} />
                    </IconButton>
                  </Tooltip>
                </Grid>
              ) : null}
            </Grid>
          </Grid>
        </Grid>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(withRouter(NavigationBar));