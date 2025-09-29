using System.ComponentModel.DataAnnotations;

namespace Core_Crud_MVC.Models
{
    public class NewEmpClass
    {
        
        public int EmpId { get; set; }

        public string? EmpName { get; set; }

        public string? EmpAddress { get; set; }

    }
}
