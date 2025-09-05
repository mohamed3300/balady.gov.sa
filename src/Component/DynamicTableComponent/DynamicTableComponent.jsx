import React, { useContext, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import TableHead from "@mui/material/TableHead";
import { GlobalContext } from "../../Context/GlobalContext";
import TextFeildComponent from "../../Component/TextFeildComponent/TextFeildComponent";
import { Queue } from "@mui/icons-material";
import { useLocation } from "react-router-dom";
import SectionTitle from "../SectionTitle/SectionTitle";
import CustomTableCell from "../CustomTableCell/CustomTableCell";

const DynamicTableComponent = ({
  title,
  headersList,
  formData,
  firstHeadCell,
}) => {
  const { isAdminUser } = useContext(GlobalContext);
  const { pathname } = useLocation();
  const [rowsDataList, setRowsDataList] = useState(
    isAdminUser && pathname.includes("user")
      ? [
          ...Array(
            Math.ceil(
              Object.entries(formData["construction_components"]).length / 6
            )
          )
            .fill(0)
            .map((item, index) => `item-${index}`),
        ]
      : ["item-0"]
  );

  return (
    <div>
      <SectionTitle title={title} />
      <div className="px-md-3">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 150 }} aria-label="custom pagination table">
            <TableHead sx={{ bgcolor: "#07706d" }}>
              <TableRow>
                <CustomTableCell
                  minWidth={45}
                  isHead={true}
                  content={
                    <IconButton
                      sx={{ color: "#fff", width: "20px", padding: 0 }}
                      onClick={() => {
                        const found = rowsDataList.find((item) =>
                          item.includes(rowsDataList.length)
                        );
                        if (found) {
                          setRowsDataList([
                            ...rowsDataList,
                            `item-${rowsDataList.length + 1}`,
                          ]);
                        } else {
                          setRowsDataList([
                            ...rowsDataList,
                            `item-${rowsDataList.length}`,
                          ]);
                        }
                      }}
                    >
                      <Queue />
                    </IconButton>
                  }
                />
                {headersList.map((head, headIndex) => (
                  <CustomTableCell
                    key={head.name ? head.name : headIndex}
                    isHead={true}
                    fontSize="20px"
                    textNoWrap={true}
                    content={head.label}
                  />
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rowsDataList.map((rowCell, rowIndex) => (
                <TableRow key={rowCell}>
                  <TableCell />
                  {headersList.map((head, headIndex) => (
                    <CustomTableCell
                      key={head.name}
                      noPadding={true}
                      content={
                        <TextFeildComponent
                          isHidden={true}
                          input={head}
                          formData={formData}
                          nestedName={`${head.name}_${rowIndex}`}
                          initialDataName={firstHeadCell}
                        />
                      }
                    />
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};

export default DynamicTableComponent;
