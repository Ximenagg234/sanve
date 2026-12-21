# Equipo de plugins y habilidades

Estado al 21 de diciembre de 2026: **ninguno está instalado**. Instalar un plugin es descargar y ejecutar código de terceros, y eso lo hace Ximena desde Claude Code con `/plugin`. Los repositorios de abajo son **candidatos** encontrados en GitHub (estrellas al 21 dic 2026). Revisión hecha hasta ahora: solo descripción y archivos principales; **no es una auditoría completa del código**. Hay muchas copias y forks con nombres parecidos: instalar solo desde el enlace confirmado.

## Diseño
| Plugin | Candidato | Estado |
|---|---|---|
| UI UX Pro Max | nextlevelbuilder/ui-ux-pro-max-skill (166 mil) | Probable original |
| Taste | leonxlnx/taste-skill | Sin verificar |
| Impeccable | pbakaus/impeccable | Sin verificar |
| Diagram Design | mahip-kakan/diagram-design (5) | Poco uso; revisar con cuidado |
| Frontend Design | anthropics/claude-code (plugin oficial `frontend-design`) | Ya disponible en esta sesión |
| Archify | tt-a1i/archify (112 mil) | Probable original |
| Understand Anything | KnowifyLab/Understand-Anything (97 mil) | Probable original |

## Oficina
| Plugin | Candidato | Estado |
|---|---|---|
| Superpowers | obra/superpowers (341 mil) | Original; ya disponible en esta sesión |
| Ponytail | no encontré el original | **Pendiente: enlace de Ximena** |
| Caveman | JuliusBrussee/caveman (128 mil) | Trae proxy local e instaladores (`install.sh`, `install.ps1`); revisar antes |
| Skills by Anthropic | anthropics/skills | Oficial |
| Claude-Mem | thedotmack/claude-mem (123 mil) | Ver aviso de privacidad abajo |
| ECC | affaan-m/everything-claude-code | Sin verificar (hay copias, p. ej. WorldFlowAI) |
| Karpathy Skills | multica-ai/andrej-karpathy-skills (242 mil) | Es un solo `CLAUDE.md`; bajo riesgo |
| I Have ADHD | UditAkhourii/adhd (4,7 mil) | Dudoso: puede no ser el que Ximena busca |

## Construcción
| Plugin | Candidato | Estado |
|---|---|---|
| Matt Pocock Skills | mattpocock/skills | El original no apareció en la búsqueda; las copias son forks, no usar |
| GStack | garrytan/gstack | Sin verificar |
| BMAD Method | bmad-code-org/BMAD-METHOD (57 mil) | Probable original |
| GSD | gsd-build/get-shit-done | Sin verificar |

## Avisos
- **Claude-Mem** registra con un gancho cada herramienta que Claude usa (`PostToolUse`, `*`) y resume cada sesión con IA. Aquí pasan teléfonos y nombres de clientes de Julián; instalarlo exige decidir si eso es aceptable según la política de datos.
- **Caveman** instala un proxy local: revisar qué intercepta.
- Varios equipos (Superpowers, GStack, BMAD, GSD) traen flujos parecidos: activar uno por tarea para no dar órdenes contradictorias.
- **/hallmark:** no sé qué es. Falta enlace o nombre exacto.

## Cómo instalar uno (lo hace Ximena)
```powershell
/plugin marketplace add <usuario/repositorio>
/plugin install <nombre>@<marketplace>
```
Se pegan dentro de Claude Code. Al instalarlo se anota aquí con fecha.
