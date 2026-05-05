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
    maxWidth: "none"
  },
  allitems: {
    "&:hover": {
      backgroundColor: "#15DB95",
      color: "#0D19A3"
    }
  },
  chip: { margin: "5px", backgroundColor: "#ffffff", color: "#5F00E7" }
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
      console.error(e);
      this.setState({ companyDetails: [], companydetailsloading: false });
    }
  };

  getStockDetails = async (company) => {
    this.setState({ stockdetailsloading: true });
    try {
      const s = await axios.get("/api/previousdaystockdetails?company=" + company);
      if (s.status === 200) {
        this.setState({ stockdetails: s.data, stockdetailsloading: false }, () => {
          localStorage.setItem("stockdetails", JSON.stringify(this.state.stockdetails));
        });
      } else {
        this.setState({ stockdetails: [], stockdetailsloading: false });
      }
    } catch (e) {
      console.error(e);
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
      console.error(e);
    }
  };

  render() {
    const { classes } = this.props;
    const { companyDetails, companydetailsloading, stockdetailsloading, stockdetails, suggest, necessarykeys, otherkeys, selectedCompany } = this.state;

    // Color for suggestion cells with sufficient contrast
    const getSuggestionCellStyle = (type) => {
      const isActive = suggest === type;
      // Use dark green and dark red for better contrast
      const green = '#006400';
      const red = '#8B0000';
      return {
        backgroundColor: isActive ? green : red,
        color: '#FFFFFF'
      };
    };

    return (
      <React.Fragment>
        <div style={{ padding: "25px" }}>
          {selectedCompany !== "" && (
            <section aria-labelledby="company-details-heading">
              <Paper elevation={3} className={classes.paper} role="region" aria-label={`Details for company ${selectedCompany}`}>
                <Typography variant="h2" id="company-details-heading">
                  {selectedCompany}
                </Typography>
              </Paper>
              <Divider />

              {companydetailsloading ? (
                <div role="status" aria-live="polite" aria-busy="true" style={{ paddingLeft: "50%" }}>
                  <Loader />
                  <span className="sr-only">Loading company details</span>
                </div>
              ) : (
                <Grid container spacing={3} justifyContent="center" alignItems="center">
                  <Grid item xs={12} md={4}>
                    <TableContainer component={Paper} aria-label="Company details">
                      <Table size="small">
                        <caption className="sr-only">Company details key-value pairs</caption>
                        <TableBody>
                          {Object.entries(companyDetails).map(([key, value]) => {
                            if (value === null) {
                              return null;
                            }
                            return (
                              <TableRow key={key} className={classes.allitems} tabIndex={-1}>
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

                  <Grid item xs={12} md={4}>
                    <TableContainer component={Paper} aria-label="Suggestion">
                      <Table size="small">
                        <caption className="sr-only">Suggestion to buy, sell or hold</caption>
                        <TableHead>
                          <TableRow>
                            <TableCell colSpan={2}>
                              <Typography variant="h3">SUGGESTION</Typography>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {['sell', 'buy', 'hold'].map((type) => (
                            <TableRow key={type} tabIndex={-1}>
                              <TableCell
                                style={getSuggestionCellStyle(type)}
                                aria-current={suggest === type ? 'true' : undefined}
                                scope="row"
                              >
                                <Typography variant="h4" component="span">
                                  {type.toUpperCase()}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                {suggest === type && (
                                  <span className="sr-only">Current suggestion</span>
                                )}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    {stockdetailsloading || stockdetails.length === 0 ? (
                      <div role="status" aria-live="polite" aria-busy="true" style={{ paddingLeft: "50%" }}>
                        <Loader />
                        <span className="sr-only">Loading stock details</span>
                      </div>
                    ) : (
                      <TableContainer component={Paper} aria-label="Necessary stock details">
                        <Table size="small">
                          <caption className="sr-only">Necessary stock details</caption>
                          <TableBody>
                            {necessarykeys.map((key) => (
                              <TableRow key={key} className={classes.allitems} tabIndex={-1}>
                                <TableCell component="th" scope="row">
                                  {key}
                                </TableCell>
                                <TableCell align="right">
                                  {stockdetails[key]}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )}

                    <Tooltip
                      classes={{ tooltip: classes.tooltip }}
                      placement="bottom"
                      interactive
                      title={
                        <Table aria-label="Additional stock details" size="small" style={{ borderCollapse: 'collapse' }}>
                          <caption className="sr-only">Additional stock details</caption>
                          <TableBody>
                            {otherkeys.map((key) => (
                              <TableRow key={key} tabIndex={-1}>
                                <TableCell component="th" scope="row">
                                  {key}
                                </TableCell>
                                <TableCell align="right">
                                  {stockdetails[key]}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      }
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        aria-describedby="more-details-tooltip"
                      >
                        More details
                      </Button>
                    </Tooltip>
                  </Grid>
                </Grid>
              )}
            </section>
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
