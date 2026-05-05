import {
  Divider,
  Grid,
  Paper,
  Typography,
  withStyles,
  Table,
  TableCell,
  TableBody,
  TableContainer,
  TableRow,
  TableHead,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Tooltip,
  Button
} from "@material-ui/core";
import React from "react";
import axios from "axios";
import Loader from "react-loader-spinner";
import moment from "moment";

import Dashboard from "./Dashboard";

const styles = (theme) => ({
  paper: {
    display: "flex",
    padding: "15px",
    margin: "15px",
    justifyContent: "center"
  },
  tooltip: {
    backgroundColor: "#f0f0f0",
    color: "#000000",
    maxWidth: "none",
    fontSize: '0.875rem',
    border: '1px solid #ccc'
  },
  allitems: {
    "&:hover": {
      backgroundColor: "#15DB95",
      color: "#0D19A3"
    }
  },
  chip: { margin: "5px", backgroundColor: "#ffffff", color: "#5F00E7" },
  focusVisible: {
    outline: '3px solid #005fcc',
    outlineOffset: '2px'
  }
});

class CompanyDetails extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      companyDetails: JSON.parse(localStorage.getItem("companyDetails")) || [],
      companyCurrentDayStockDetails:
        JSON.parse(localStorage.getItem("companyCurrentDayStockDetails")) || [],
      selectedCompany:
        JSON.parse(localStorage.getItem("selectedCompany")) || "",
      companydetailsloading: false,
      stockdetailsloading: false,
      suggest: JSON.parse(localStorage.getItem("suggest")) || "",
      necessarykeys: [
        "Date",
        "Open Price",
        "High Price",
        "Low Price",
        "Close Price"
      ],
      otherkeys: [
        "WAP",
        "No.of Shares",
        "No. of Trades",
        "Total Turnover (Rs.)",
        "% Deli. Qty to Traded Qty",
        "Spread High-Low",
        "Spread Close-Open"
      ],
      stockdetails: JSON.parse(localStorage.getItem("stockdetails")) || []
    };
  }

  componentDidMount = () => {
    const { match } = this.props;
    const company = match.params.company;
    const prevcompany = JSON.parse(localStorage.getItem("selectedCompany"));
    const curdate = moment().format("DD-MM-YYYY");
    const prevdate =
      localStorage.getItem("date") == null
        ? curdate
        : localStorage.getItem("date");

    if (prevcompany === company && prevdate === curdate) {
      return;
    }

    this.setState({ selectedCompany: company }, () => {
      localStorage.setItem(
        "selectedCompany",
        JSON.stringify(this.state.selectedCompany)
      );
      this.getDetails(this.state.selectedCompany);
    });
  };

  getDetails = async (company) => {
    this.getCompanyDetails(company);
    this.getStockDetails(company);
    this.getSuggestion(company);
  };

  getCompanyDetails = async (company) => {
    this.setState({ companydetailsloading: true });
    try {
      const s = await axios.get("/api/companydetails?company=" + company);
      if (s.status === 200) {
        let companyDetails = s.data;
        this.setState(
          { companyDetails: companyDetails, companydetailsloading: false },
          () => {
            localStorage.setItem(
              "companyDetails",
              JSON.stringify(this.state.companyDetails)
            );
          }
        );
      } else {
        this.setState({ companyDetails: [], companydetailsloading: false });
      }
    } catch (e) {
      console.log(e);
      this.setState({ companyDetails: [], companydetailsloading: false });
    }
  };

  getStockDetails = async (company) => {
    this.setState({ stockdetailsloading: true });
    try {
      const s = await axios.get("/api/previousdaystockdetails?company=" + company);
      if (s.status === 200) {
        this.setState(
          { stockdetails: s.data, stockdetailsloading: false },
          () => {
            localStorage.setItem(
              "stockdetails",
              JSON.stringify(this.state.stockdetails)
            );
          }
        );
      } else {
        this.setState({ stockdetails: [], stockdetailsloading: false });
      }
    } catch (e) {
      console.log(e);
      this.setState({ stockdetails: [], stockdetailsloading: false });
    }
  };

  getSuggestion = async (company) => {
    try {
      const t = await axios.get("/api/suggest?company=" + company);
      if (t.status === 200) {
        let suggest = t.data["suggest"];
        if (suggest.length === 0) {
          suggest = "hold";
        }
        this.setState({ suggest: suggest }, () => {
          localStorage.setItem("suggest", JSON.stringify(this.state.suggest));
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  render() {
    const { classes } = this.props;
    const { companyDetails, selectedCompany, companydetailsloading, suggest, stockdetailsloading, stockdetails, necessarykeys, otherkeys } = this.state;

    // Colors for suggestion cells with sufficient contrast
    const suggestColors = {
      sell: { backgroundColor: '#d32f2f', color: '#ffffff' }, // red 700
      buy: { backgroundColor: '#388e3c', color: '#ffffff' },  // green 700
      hold: { backgroundColor: '#fbc02d', color: '#000000' }  // yellow 700
    };

    return (
      <React.Fragment>
        <div style={{ padding: "25px" }}>
          {selectedCompany !== "" && (
            <div>
              <Paper elevation={3} className={classes.paper} role="region" aria-labelledby="company-name">
                <Typography variant="h4" id="company-name">
                  {selectedCompany}
                </Typography>
              </Paper>
              <Divider />
              {companydetailsloading ? (
                <Loader
                  style={{ paddingLeft: "50%" }}
                  aria-label="Loading company details"
                />
              ) : (
                <Grid container spacing={3} justifyContent="center" alignItems="center">
                  <Grid item>
                    <TableContainer component={Paper} aria-label="Company details">
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell scope="col">Key</TableCell>
                            <TableCell scope="col" align="right">Value</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {Object.entries(companyDetails).map(([key, value]) => {
                            if (value === null || value === undefined) {
                              return null;
                            }
                            return (
                              <TableRow className={classes.allitems} key={key} tabIndex={-1}>
                                <TableCell component="th" scope="row">
                                  {key}
                                </TableCell>
                                <TableCell align="right">{value}</TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                  <Grid item>
                    <TableContainer component={Paper} aria-label="Suggestion">
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell scope="col">
                              <Typography variant="h4">SUGGESTION</Typography>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {['sell', 'buy', 'hold'].map((type) => (
                            <TableRow key={type} tabIndex={-1}>
                              <TableCell
                                style={
                                  suggest === type
                                    ? suggestColors[type]
                                    : { backgroundColor: '#f5f5f5', color: '#000000' }
                                }
                                role="cell"
                                aria-selected={suggest === type}
                              >
                                <Typography variant="h4" component="span">
                                  {type.toUpperCase()}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                  <Grid item>
                    {stockdetailsloading || stockdetails.length === 0 ? (
                      <Loader
                        style={{ paddingLeft: "50%" }}
                        aria-label="Loading stock details"
                      />
                    ) : (
                      <TableContainer component={Paper} aria-label="Stock details">
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell scope="col">Key</TableCell>
                              <TableCell scope="col" align="right">Value</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {necessarykeys.map((key) => {
                              const val = stockdetails[key];
                              if (val === null || val === undefined) return null;
                              return (
                                <TableRow className={classes.allitems} key={key} tabIndex={-1}>
                                  <TableCell component="th" scope="row">
                                    {key}
                                  </TableCell>
                                  <TableCell align="right">{val}</TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )}
                    <Tooltip
                      classes={{ tooltip: classes.tooltip }}
                      placement="bottom"
                      interactive
                      enterTouchDelay={0}
                      leaveTouchDelay={3000}
                      title={
                        <Table aria-label="More stock details">
                          <TableHead>
                            <TableRow>
                              <TableCell scope="col">Key</TableCell>
                              <TableCell scope="col" align="right">Value</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {otherkeys.map((key) => {
                              const val = stockdetails[key];
                              if (val === null || val === undefined) return null;
                              return (
                                <TableRow key={key} tabIndex={-1}>
                                  <TableCell component="th" scope="row">
                                    {key}
                                  </TableCell>
                                  <TableCell align="right">{val}</TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      }
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        aria-describedby="more-details-tooltip"
                        classes={{ focusVisible: classes.focusVisible }}
                      >
                        more details
                      </Button>
                    </Tooltip>
                  </Grid>
                </Grid>
              )}
            </div>
          )}

          {selectedCompany !== "" && stockdetails.length !== 0 && (
            <Dashboard company={selectedCompany} key="dashboard" />
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(CompanyDetails);
