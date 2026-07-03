using Microsoft.AspNetCore.Mvc;
using UsersService.Data;
using UsersService.Models;

namespace UsersService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly UsersDbContext _context;

        public UsersController(UsersDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetUsuarios()
        {
            var usuarios = _context.Usuarios.ToList();

            return Ok(usuarios);
        }

        [HttpGet("pacientes")]
        public IActionResult GetPacientes()
        {
            var pacientes = _context.Usuarios
                .Where(u => u.Rol == "Paciente")
                .ToList();

            return Ok(pacientes);
        }

        [HttpPost("register")]
        public IActionResult Register(Usuario usuario)
        {
            _context.Usuarios.Add(usuario);

            _context.SaveChanges();

            return Ok(usuario);
        }

        [HttpGet("profesionales")]
        public IActionResult GetProfesionales()
        {
            var profesionales = _context.Usuarios
                .Where(u => u.Rol == "medico")
                .Select(u => new
                {
                    u.IdUsuario,
                    u.Nombre,
                    u.Correo,
                    u.Especialidad
                })
                .ToList();

            return Ok(profesionales);
        }

        [HttpPost("doctor")]
        public IActionResult CrearDoctor([FromBody] Usuario doctor)
        {
            doctor.Rol = "medico";

            _context.Usuarios.Add(doctor);

            _context.SaveChanges();

            return Ok(doctor);
        }
    }
}
