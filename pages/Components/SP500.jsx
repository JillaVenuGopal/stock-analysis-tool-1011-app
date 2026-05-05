import React from "react";
import { Paper, Typography, withStyles } from "@material-ui/core";

import Dashboard from "./Dashboard";

const styles = (theme) => ({
  paper: {
    display: "flex",
    padding: "15px",
    margin: "15px",
    justifyContent: "center",
    backgroundColor: theme.palette.background.default,
  },
  container: {
    padding: "25px",
  },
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
      <React.Fragment>
        <main className={classes.container}>
          <Paper elevation={0} className={classes.paper} role="region" aria-label="SP 500 section">
            <Typography component="h1" variant="h4">
              SP 500
            </Typography>
          </Paper>
          <Dashboard company="sp500" />
        </main>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SP500);
