import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Paper,
  withStyles,
  Typography,
} from "@material-ui/core";
import React from "react";
import { NavLink } from "react-router-dom";

const styles = (theme) => ({
  root: {
    width: "100%",
  },
  heading: {
    fontSize: theme.typography.pxToRem(15),
    fontWeight: theme.typography.fontWeightRegular,
  },
  link: {
    textDecoration: "none",
    outline: 'none',
    '&:focus-visible': {
      outline: `2px solid #0D19A3`,
      outlineOffset: '2px',
    },
  },
  paper: {
    display: "flex",
    alignItems: 'center',
    justifyContent: 'center',
    '& > *': {
      padding: theme.spacing(2),
      width: "100%",
      height: "100%",
    },
    backgroundColor: "#15DB95",
    color: "#0D19A3",
  },
  accordion: {
    border: "none",
    backgroundColor: "#15DB95",
    color: "#0D19A3",
  },
});

class SideBar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      expanded: null,
    };
  }

  handleChange = (panel) => (event, isExpanded) => {
    this.setState({ expanded: isExpanded ? panel : false });
  };

  componentDidMount = () => {
    console.log("Sidebar");
  };

  render() {
    const { classes } = this.props;
    const { expanded } = this.state;

    return (
      <nav aria-label="Sidebar navigation" className={classes.root} style={{ backgroundColor: "#15DB95", height: "100%" }}>
        <Paper className={classes.paper} elevation={0} role="region" aria-labelledby="top10-header">
          <Accordion
            expanded={expanded === 'panel1'}
            onChange={this.handleChange('panel1')}
            className={classes.accordion}
          >
            <AccordionSummary
              aria-controls="panel1-content"
              id="top10-header"
              aria-expanded={expanded === 'panel1'}
            >
              <Typography component="h2" variant="h5" tabIndex={-1} style={{color: '#0D19A3'}}>
                TOP 10
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/10/buy" }}
                className={classes.link}
                activeClassName="active"
                aria-label="Top 10 Buy"
              >
                <Paper className={classes.paper} elevation={0} role="link" tabIndex={0} aria-describedby="top10-buy-desc">
                  <Typography component="span" variant="h6" id="top10-buy-desc" style={{color: '#0D19A3'}}>
                    BUY
                  </Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/10/sell" }}
                className={classes.link}
                activeClassName="active"
                aria-label="Top 10 Sell"
              >
                <Paper className={classes.paper} elevation={0} role="link" tabIndex={0} aria-describedby="top10-sell-desc">
                  <Typography component="span" variant="h6" id="top10-sell-desc" style={{color: '#0D19A3'}}>
                    SELL
                  </Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="region" aria-labelledby="top30-header">
          <Accordion
            expanded={expanded === 'panel2'}
            onChange={this.handleChange('panel2')}
            className={classes.accordion}
          >
            <AccordionSummary
              aria-controls="panel2-content"
              id="top30-header"
              aria-expanded={expanded === 'panel2'}
            >
              <Typography component="h2" variant="h5" tabIndex={-1} style={{color: '#0D19A3'}}>
                TOP 30
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/30/buy" }}
                className={classes.link}
                activeClassName="active"
                aria-label="Top 30 Buy"
              >
                <Paper className={classes.paper} elevation={0} role="link" tabIndex={0} aria-describedby="top30-buy-desc">
                  <Typography component="span" variant="h6" id="top30-buy-desc" style={{color: '#0D19A3'}}>
                    BUY
                  </Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to={{ pathname: "/top/30/sell" }}
                className={classes.link}
                activeClassName="active"
                aria-label="Top 30 Sell"
              >
                <Paper className={classes.paper} elevation={0} role="link" tabIndex={0} aria-describedby="top30-sell-desc">
                  <Typography component="span" variant="h6" id="top30-sell-desc" style={{color: '#0D19A3'}}>
                    SELL
                  </Typography>
                </Paper>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper elevation={0} className={classes.paper} role="region" aria-labelledby="sectors-header">
          <NavLink to={{ pathname: "/sectors" }} className={classes.link} aria-label="Sectors">
            <Paper elevation={0} className={classes.paper} role="link" tabIndex={0}>
              <Typography component="h2" variant="h5" id="sectors-header" style={{color: '#0D19A3'}}>
                SECTORS
              </Typography>
            </Paper>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="region" aria-labelledby="sp500-header">
          <NavLink to={{ pathname: "/sp500" }} className={classes.link} aria-label="S and P 500">
            <Paper className={classes.paper} elevation={0} role="link" tabIndex={0}>
              <Typography component="h2" variant="h5" id="sp500-header" style={{color: '#0D19A3'}}>
                S AND P 500
              </Typography>
            </Paper>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="region" aria-labelledby="toprevenue-header">
          <NavLink to={{ pathname: "/revenue" }} className={classes.link} aria-label="Top Revenue">
            <Paper className={classes.paper} elevation={0} role="link" tabIndex={0}>
              <Typography component="h2" variant="h5" id="toprevenue-header" style={{color: '#0D19A3'}}>
                TOP REVENUE
              </Typography>
            </Paper>
          </NavLink>
        </Paper>
      </nav>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SideBar);
