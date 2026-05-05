import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Paper,
  withStyles,
  Typography,
  ButtonBase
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
    color: "inherit",
    display: "block",
    width: "100%"
  },
  paper: {
    display: "flex",
    "& > *": {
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
      expanded: false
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
      <div style={{ backgroundColor: "#15DB95", height: "100%" }}>
        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <Accordion
            className={classes.accordion}
            expanded={expanded === 'panel1'}
            onChange={this.handleChange('panel1')}
          >
            <AccordionSummary
              expandIcon={<span aria-hidden="true">▸</span>}
              aria-controls="panel1-content"
              id="panel1-header"
              role="button"
              tabIndex={0}
            >
              <Typography variant="h4">TOP 10</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to="/top/10/buy"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 10 Buy"
              >
                <ButtonBase style={{ width: '100%' }}>
                  <Typography variant="h6">BUY</Typography>
                </ButtonBase>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to="/top/10/sell"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 10 Sell"
              >
                <ButtonBase style={{ width: '100%' }}>
                  <Typography variant="h6">SELL</Typography>
                </ButtonBase>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <Accordion
            className={classes.accordion}
            expanded={expanded === 'panel2'}
            onChange={this.handleChange('panel2')}
          >
            <AccordionSummary
              expandIcon={<span aria-hidden="true">▸</span>}
              aria-controls="panel2-content"
              id="panel2-header"
              role="button"
              tabIndex={0}
            >
              <Typography variant="h4">TOP 30</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <NavLink
                to="/top/30/buy"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 30 Buy"
              >
                <ButtonBase style={{ width: '100%' }}>
                  <Typography variant="h6">BUY</Typography>
                </ButtonBase>
              </NavLink>
            </AccordionDetails>
            <AccordionDetails>
              <NavLink
                to="/top/30/sell"
                className={classes.link}
                activeClassName="active"
                aria-label="Top 30 Sell"
              >
                <ButtonBase style={{ width: '100%' }}>
                  <Typography variant="h6">SELL</Typography>
                </ButtonBase>
              </NavLink>
            </AccordionDetails>
          </Accordion>
        </Paper>

        <Paper elevation={0} className={classes.paper} role="navigation" aria-label="Sidebar navigation">
          <NavLink
            to="/sectors"
            className={classes.link}
            activeClassName="active"
            aria-label="Sectors"
          >
            <ButtonBase style={{ width: '100%' }}>
              <Typography variant="h4">SECTORS</Typography>
            </ButtonBase>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <NavLink
            to="/sp500"
            className={classes.link}
            activeClassName="active"
            aria-label="S and P 500"
          >
            <ButtonBase style={{ width: '100%' }}>
              <Typography variant="h4">S AND P 500</Typography>
            </ButtonBase>
          </NavLink>
        </Paper>

        <Paper className={classes.paper} elevation={0} role="navigation" aria-label="Sidebar navigation">
          <NavLink
            to="/revenue"
            className={classes.link}
            activeClassName="active"
            aria-label="Top Revenue"
          >
            <ButtonBase style={{ width: '100%' }}>
              <Typography variant="h4">TOP REVENUE</Typography>
            </ButtonBase>
          </NavLink>
        </Paper>
      </div>
    );
  }
}

export default withStyles(styles, { withTheme: true })(SideBar);
