import React from "react";
import { Paper, Typography, withStyles } from "@material-ui/core";

import Dashboard from "./Dashboard";

const styles = (theme) => ({
  paper: {
    display: "flex",
    padding: theme.spacing(2),
    margin: theme.spacing(2),
    justifyContent: "center",
    backgroundColor: "inherit",
    textAlign: "center"
  },
  main: {
    padding: theme.spacing(3),
  }
});

class SP500 extends React.Component {
  constructor(props) {
    super(props);
    this.state = { sp500: [] };
  }
  componentDidMount = () => {
    console.log("SP500");
  };
  render() {
    const { classes } = this.props;
    return (
      <main className={classes.main} role="main" aria-label="S&P 500 Dashboard">
        <Paper elevation={0} className={classes.paper}>
          <Typography component="h1" variant="h4">
            S&P 500
          </Typography>
        </Paper>
        <Dashboard company="sp500" />
      </main>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SP500);
