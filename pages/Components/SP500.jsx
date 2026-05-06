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
  },
  mainContainer: {
    padding: theme.spacing(3),
  },
});

class SP500 extends React.Component {
  constructor(props) {
    super(props);
    this.state = { sp500: [] };
  }

  componentDidMount() {
    // Removed console.log for production readiness and security
  }

  render() {
    const { classes } = this.props;
    return (
      <main className={classes.mainContainer} aria-label="S&P 500 Dashboard">
        <Paper elevation={0} className={classes.paper} role="region" aria-labelledby="sp500-heading">
          <Typography variant="h4" component="h1" id="sp500-heading">
            SP 500
          </Typography>
        </Paper>
        <Dashboard company="sp500" />
      </main>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SP500);
