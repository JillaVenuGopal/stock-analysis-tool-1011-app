import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
  Typography,
  CircularProgress,
  IconButton
} from "@material-ui/core";
import axios from "axios";
import {
  DataGrid,
  GridToolbarContainer,
  GridToolbarExport
} from "@material-ui/data-grid";
import moment from "moment";
import { withStyles } from "@material-ui/core/styles";
import InfoIcon from '@material-ui/icons/Info';

const styles = (theme) => ({
  tooltip: {
    backgroundColor: "#333333",
    color: "#FFFFFF",
    maxWidth: "none"
  },
  visuallyHidden: {
    border: 0,
    clip: 'rect(0 0 0 0)',
    height: 1,
    margin: -1,
    overflow: 'hidden',
    padding: 0,
    position: 'absolute',
    width: 1
  }
});

class Simulation extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      cols: JSON.parse(localStorage.getItem("cols")) || [],
      loading: false,
      tooltipopen: false,
      days: JSON.parse(localStorage.getItem("days")) || "",
      rows: JSON.parse(localStorage.getItem("rows")) || []
    };
    this.tooltipId = "days-tooltip";
    this.selectRef = React.createRef();
  }

  componentDidMount = () => {
    console.log("Simulation");
  };

  onSelectDays = async (e) => {
    const days = e.target.value;
    const prevdays = localStorage.getItem("days");
    const curdate = moment().format("DD-MM-YYYY");
    const prevdate =
      localStorage.getItem("date") == null
        ? curdate
        : localStorage.getItem("date");

    if (days == prevdays && prevdate == curdate) {
      return;
    }
    this.setState({ days: days, tooltipopen: false }, () => {
      localStorage.setItem("days", JSON.stringify(this.state.days));
    });

    this.setState({ loading: true }, () => {});
    await axios
      .get("/api/simulationtop" + "?" + "days=" + days)
      .then((s) => {
        if (s.status === 200) {
          let response = s.data;
          const rows = response;
          let cols = [];
          Object.keys(rows[0]).forEach((key) => {
            cols.push({ field: key, headerName: key, width: 150 });
          });

          for (let i = 0; i < cols.length; i++) {
            const element = cols[i];
            if (element["field"] === "company") {
              element["width"] = 300;
              cols[i] = element;
            }
            if (element["field"] === "predicted") {
              cols.splice(i, 1);
              i--;
            }
          }
          this.setState({ rows: rows, cols: cols, loading: false }, () => {
            localStorage.setItem("rows", JSON.stringify(this.state.rows));
            localStorage.setItem("cols", JSON.stringify(this.state.cols));
            // Move focus to data grid for screen reader context
            if (this.dataGridRef) {
              this.dataGridRef.focus();
            }
          });
        } else {
          this.setState({ rows: [], cols: [], loading: false }, () => {});
        }
      })
      .catch((e) => {
        this.setState({ rows: [], cols: [], loading: false }, () => {});
        console.log(e);
      });
  };

  exportToCSV = () => {
    return (
      <GridToolbarContainer>
        <GridToolbarExport aria-label="Export data as CSV" />
      </GridToolbarContainer>
    );
  };

  handleTooltipClose = () => {
    this.setState({ tooltipopen: false });
  };

  render() {
    const today = new Date();
    let logged = JSON.parse(localStorage.getItem("logged"));
    const { classes } = this.props;
    return (
      <React.Fragment>
        <div
          style={{
            padding: "25px"
          }}
        >
          <Tooltip
            open={this.state.tooltipopen}
            onClose={this.handleTooltipClose}
            classes={{ tooltip: classes.tooltip }}
            title={
              <Typography variant="h6" id={this.tooltipId}>
                Sign in to access
              </Typography>
            }
            interactive
            disableFocusListener
            disableHoverListener
            disableTouchListener
          >
            <FormControl style={{ minWidth: "150px" }} variant="outlined">
              <InputLabel htmlFor="days-select">Days</InputLabel>
              <Select
                style={{ width: "100%" }}
                labelId="days-label"
                id="days-select"
                inputProps={{
                  'aria-describedby': this.state.tooltipopen ? this.tooltipId : undefined
                }}
                onChange={(e) => {
                  const val = e.target.value;
                  if (logged === true) {
                    this.onSelectDays(e);
                  } else {
                    this.setState({
                      days: val,
                      tooltipopen: true
                    });
                  }
                }}
                value={this.state.days}
                label="Days"
                aria-label="Select number of days"
                ref={this.selectRef}
                onBlur={() => {
                  if (this.state.tooltipopen) {
                    this.handleTooltipClose();
                  }
                }}
              >
                {[30, 60, 90, 180, 360, 720].map((period) => {
                  return (
                    <MenuItem key={period.toString()} value={period} aria-label={`${period} days`}> 
                      {period}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </Tooltip>

          {this.state.loading ? (
            <div role="status" aria-live="polite" aria-busy="true" style={{ marginTop: '20px' }}>
              <CircularProgress aria-label="Loading data" />
              <span className={classes.visuallyHidden}>Loading data...</span>
            </div>
          ) : (
            this.state.rows.length !== 0 && (
              <div tabIndex={-1} ref={(ref) => (this.dataGridRef = ref)}>
                <DataGrid
                  rows={this.state.rows}
                  columns={this.state.cols}
                  autoHeight
                  disableSelectionOnClick
                  components={{
                    Toolbar: this.exportToCSV
                  }}
                  getRowId={(row) => row.id || row.company || JSON.stringify(row)}
                  aria-label="Simulation data grid"
                />
              </div>
            )
          )}
        </div>
      </React.Fragment>
    );
  }
}

export default withStyles(styles, { withTheme: true })(Simulation);
