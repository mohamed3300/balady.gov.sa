// import React, { useState } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableFooter from "@mui/material/TableFooter";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import IconButton from "@mui/material/IconButton";
// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";
// import TextField from "@mui/material/TextField";
// import TableHead from "@mui/material/TableHead";
// import TextFeildComponent from "../../Component/TextFeildComponent/TextFeildComponent";

// function createData(id, name, calories, fat, fat1, fat2) {
//   return { id, name, calories, fat, fat1, fat2 };
// }

// const initialRows = [
//   createData(1, " الحد حسب الصك"),
//   createData(
//     2,
//     " الحد حسب الطبيعة ",
//     " 	قطعة رقم 1071 ",
//     " 	قطعة رقم 1073  ",
//     " شارع عرض 18 متر",
//     " 	منطقة مشاه "
//   ),
//   createData(3, " الطول حسب الصك "),
//   createData(4, "الطول حسب الطبيعة ", " 18 ", " 	25 ", " 	18 ", "25 "),
//   createData(5, " الإرتداد ", "2.2 ", "2.2 ", " 3.6	 ", " 2"),
//   createData(6, " البروز ", " 0 ", " 0 ", " 	0 ", " 0"),

//   // ... أضف صفوف إضافية حسب الحاجة
// ];

// const Table3 = ({ dataList, formData }) => {
//   const [rows, setRows] = useState(initialRows);
//   // const [page, setPage] = useState(0);
//   // const [rowsPerPage, setRowsPerPage] = useState(5);

//   // const handleChangePage = (event, newPage) => {
//   //   setPage(newPage);
//   // };

//   // const handleChangeRowsPerPage = (event) => {
//   //   setRowsPerPage(parseInt(event.target.value, 10));
//   //   setPage(0);
//   // };

//   // const handleAddRow = () => {
//   //   const newRow = createData(rows.length + 1, '', 0, 0);
//   //   setRows([...rows, newRow]);
//   // };

//   const handleDeleteRow = (id) => {
//     const updatedRows = rows.filter((row) => row.id !== id);
//     setRows(updatedRows);
//   };

//   const handleCellChange = (id, property, value) => {
//     const updatedRows = rows.map((row) =>
//       row.id === id ? { ...row, [property]: value } : row
//     );
//     setRows(updatedRows);
//   };

//   return (
//     <TableContainer component={Paper}>
//       <Table sx={{ minWidth: 120 }} aria-label="custom pagination table">
//         <TableHead sx={{ bgcolor: "#07706d" }}>
//           <TableRow>
//             <TableCell
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//               align="center"
//               // sx={{ color: "#fff", px: "0px", minWidth: "150px" }}
//             ></TableCell>
//             <TableCell
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//               align="center"
//               // sx={{ fontSize: "20px", py: "17px", color: "#fff", px: "0px" }}
//             >
//               الشمال
//             </TableCell>
//             <TableCell
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//               align="center"
//               // sx={{ fontSize: "20px", py: "17px", color: "#fff", px: "0px" }}
//             >
//               الشرق
//             </TableCell>

//             <TableCell
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//               align="center"
//               // sx={{ fontSize: "20px", py: "17px", color: "#fff", px: "0px" }}
//             >
//               الجنوب
//             </TableCell>

//             <TableCell
//               sx={{
//                 fontSize: "20px",
//                 minWidth: "150px",

//                 // textWrap: "nowrap",
//                 py: "17px",
//                 color: "#fff",
//                 px: "70px",
//               }}
//               align="center"
//               // sx={{ fontSize: "20px", py: "17px", color: "#fff", px: "0px" }}
//             >
//               الغرب
//             </TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {dataList.map((input) => (
//             <TableRow key={input.name} sx={{ bgcolor: "#fff" }}>
//               <TableCell sx={{ p: "0" }} align="center">
//                 <TextField
//                   fullWidth
//                   value={input.label}
//                   sx={{ "& fieldset": { border: "none" } }}
//                 />
//               </TableCell>

//               {[
//                 { name: `${input.name}_north`, type: "text", short: "north" },
//                 { name: `${input.name}_east`, type: "text", short: "east" },
//                 { name: `${input.name}_south`, type: "text", short: "south" },
//                 { name: `${input.name}_west`, type: "text", short: "west" },
//               ].map((item) => (
//                 <TableCell sx={{ p: "0" }} bgcolor="#efecec">
//                   <TextFeildComponent
//                     isHidden={true}
//                     input={item}
//                     defaultValue={
//                       formData[input.name]
//                         ? formData[input.name][item.short]
//                         : ""
//                     }
//                   />
//                   {/* <TextField
//                     fullWidth
//                     value={row.name}
//                     sx={{ "& fieldset": { border: "none" } }}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "name", e.target.value)
//                     }
//                     autoComplete="non"
//                   /> */}
//                 </TableCell>
//               ))}
//             </TableRow>
//           ))}
//           {/* {rows
//             // .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//             .map((row) => (
//               <TableRow key={row.id} sx={{ bgcolor: "#fff" }}>
//                 <TableCell sx={{ p: "0" }} bgcolor="#efecec">
//                   <TextField
//                     fullWidth
//                     value={row.name}
//                     sx={{ "& fieldset": { border: "none" } }}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "name", e.target.value)
//                     }
//                     autoComplete="non"
//                   />
//                 </TableCell>

//                 <TableCell align="right" sx={{ p: "0" }}>
//                   <TextField
//                     sx={{ "& fieldset": { border: "none" } }}
//                     fullWidth
//                     value={row.calories}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "calories", e.target.value)
//                     }
//                     autoComplete="none"
//                   />
//                 </TableCell>

//                 <TableCell align="right" sx={{ p: "0" }}>
//                   <TextField
//                     sx={{ "& fieldset": { border: "none" } }}
//                     fullWidth
//                     value={row.fat}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "fat", e.target.value)
//                     }
//                     autoComplete="none"
//                   />
//                 </TableCell>

//                 <TableCell align="right" sx={{ p: "0" }}>
//                   <TextField
//                     sx={{ "& fieldset": { border: "none" } }}
//                     fullWidth
//                     value={row.fat1}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "fat1", e.target.value)
//                     }
//                     autoComplete="none"
//                   />
//                 </TableCell>

//                 <TableCell align="right" sx={{ p: "0" }}>
//                   <TextField
//                     sx={{ "& fieldset": { border: "none" } }}
//                     fullWidth
//                     value={row.fat2}
//                     onChange={(e) =>
//                       handleCellChange(row.id, "fat2", e.target.value)
//                     }
//                     autoComplete="none"
//                   />
//                 </TableCell>
//               </TableRow>
//             ))} */}
//         </TableBody>
//       </Table>
//     </TableContainer>
//   );
// };

// export default Table3;
