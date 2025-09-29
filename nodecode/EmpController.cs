using Core_Crud_MVC.Models;
using Hl7.Fhir.Utility;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace Core_Crud_MVC.Controllers
{
    public class EmpController : Controller
    {
        SqlConnection sqlConnection = new SqlConnection("Data Source=(localdb)\\MSSQLLocalDB;Initial Catalog=master;Integrated Security=True;Connect Timeout=30;Encrypt=False;TrustServerCertificate=False;ApplicationIntent=ReadWrite;MultiSubnetFailover=False");

       
      
        [HttpGet]
        public IActionResult Index()
        {
            sqlConnection.Open();
            NewEmpClass sss = new NewEmpClass();
            SqlCommand cmd = new  SqlCommand("select * from emp",sqlConnection);
            SqlDataReader reader = cmd.ExecuteReader();
            reader.Read();
            
            ViewBag.id = reader["id"];
            ViewBag.Name = reader["name"];
            ViewBag.Address = reader["address"];

            sss.EmpId = (int)reader["id"];
            sss.EmpName = (string)reader["name"];
            sss.EmpAddress = (string)reader["address"];

            ViewBag.Emp = sss;
           

            return View();
        }
      

        [HttpGet]
        public JsonResult AjaxGetCall()
        {
            sqlConnection.Open();
            NewEmpClass employee = new NewEmpClass();
            SqlCommand cmd = new SqlCommand("select * from emp where id=141", sqlConnection);
            SqlDataReader reader = cmd.ExecuteReader();
            reader.Read();
                employee.EmpId = (int)reader["id"];
                employee.EmpAddress = (string)reader["name"];
                employee.EmpName = (string)reader["address"];
           
            return Json(employee);
        }

        [HttpPost]
        public JsonResult Insert(List<NewEmpClass> Employee)
        {
            return Json(Employee);
        }

        [HttpPut]
        public string Update()
        {
            sqlConnection.Open();
            SqlCommand cmd = new SqlCommand("update emp set name='mmm1', address='uuu1' where id=222", sqlConnection);
            cmd.ExecuteNonQuery();
            return "Data Updated";
        }

        [HttpDelete]
        public string Delete()
        {
            sqlConnection.Open();
            SqlCommand cmd = new SqlCommand("delete from emp where id=4", sqlConnection);
            cmd.ExecuteNonQuery();
            return "Data Deleted";
        }
    }
}
