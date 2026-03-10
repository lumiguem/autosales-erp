import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, ArrowLeft, CheckCircle2, CheckSquare, ClipboardList, FileText, History, Mail, MapPin, Phone, Trash2, UserRound, X } from "lucide-react";
import type { Lead, LeadActivity, LeadActivityType, LeadStatus, LeadStatusEvent, LeadTask, LeadTaskPriority } from "../types";
import { leadService } from "../services/leadService";

interface LeadDetailViewProps {
    leadId: number;
    onBack: () => void;
    onCreateQuote: (leadId: number) => void;
}

const PIPELINE: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "LOST"];

const STATUS_LABEL: Record<LeadStatus, string> = {
    NEW: "Nuevo",
    CONTACTED: "Contactado",
    QUALIFIED: "Calificado",
    CONVERTED: "Convertido",
    LOST: "Perdido"
};

const STATUS_BADGE: Record<LeadStatus, string> = {
    NEW: "bg-slate-100 text-slate-700",
    CONTACTED: "bg-blue-50 text-blue-700",
    QUALIFIED: "bg-indigo-50 text-indigo-700",
    CONVERTED: "bg-emerald-50 text-emerald-700",
    LOST: "bg-rose-50 text-rose-700"
};

type DetailTab = "info" | "activity" | "timeline" | "tasks";
type ToastType = "success" | "error";

interface ToastState {
    type: ToastType;
    message: string;
}

export function LeadDetailView({ leadId, onBack, onCreateQuote }: LeadDetailViewProps) {
    const [lead, setLead] = useState<Lead | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<DetailTab>("info");
    const [draftStatus, setDraftStatus] = useState<LeadStatus | null>(null);
    const [showConfirmSave, setShowConfirmSave] = useState(false);
    const [isSavingStatus, setIsSavingStatus] = useState(false);
    const [activityLogs, setActivityLogs] = useState<LeadActivity[]>([]);
    const [activitiesLoading, setActivitiesLoading] = useState(false);
    const [activityError, setActivityError] = useState<string | null>(null);
    const [activityComment, setActivityComment] = useState("");
    const [activityType, setActivityType] = useState<LeadActivityType>("CALL");
    const [showActivityModal, setShowActivityModal] = useState(false);
    const [tasks, setTasks] = useState<LeadTask[]>([]);
    const [tasksLoading, setTasksLoading] = useState(false);
    const [taskError, setTaskError] = useState<string | null>(null);
    const [taskTitle, setTaskTitle] = useState("");
    const [taskDueDate, setTaskDueDate] = useState("");
    const [taskPriority, setTaskPriority] = useState<LeadTaskPriority>("MEDIUM");
    const [statusEvents, setStatusEvents] = useState<LeadStatusEvent[]>([]);
    const [statusEventsLoading, setStatusEventsLoading] = useState(false);
    const [taskToDeleteId, setTaskToDeleteId] = useState<number | null>(null);
    const [toast, setToast] = useState<ToastState | null>(null);
    const [toastVisible, setToastVisible] = useState(false);

    useEffect(() => {
        if (!toast) return;
        setToastVisible(true);
        const hideTimeout = window.setTimeout(() => setToastVisible(false), 2200);
        const clearTimeout = window.setTimeout(() => setToast(null), 2600);
        return () => {
            window.clearTimeout(hideTimeout);
            window.clearTimeout(clearTimeout);
        };
    }, [toast]);

    useEffect(() => {
        const loadLead = async () => {
            setLoading(true);
            setLoadError(null);
            try {
                const data = await leadService.getById(leadId);
                setLead(data);
            } catch (err) {
                console.error("Error cargando detalle del lead", err);
                setLoadError("No se pudo cargar el detalle del lead.");
            } finally {
                setLoading(false);
            }
        };

        void loadLead();
    }, [leadId]);

    const currentStatus: LeadStatus | null = useMemo(() => {
        if (!lead) return null;
        return lead.status;
    }, [lead]);

    useEffect(() => {
        setDraftStatus(currentStatus);
    }, [currentStatus, leadId]);

    useEffect(() => {
        const loadActivities = async () => {
            setActivitiesLoading(true);
            setActivityError(null);
            try {
                const data = await leadService.getActivities(leadId);
                setActivityLogs(data);
            } catch (err) {
                console.error("Error cargando actividades del lead", err);
                setActivityError("No se pudo cargar la actividad del lead.");
            } finally {
                setActivitiesLoading(false);
            }
        };

        void loadActivities();
    }, [leadId]);

    useEffect(() => {
        const loadTasks = async () => {
            setTasksLoading(true);
            setTaskError(null);
            try {
                const data = await leadService.getTasks(leadId);
                setTasks(data);
            } catch (err) {
                console.error("Error cargando tareas del lead", err);
                setTaskError("No se pudieron cargar las tareas.");
                setTasks([]);
            } finally {
                setTasksLoading(false);
            }
        };
        void loadTasks();
    }, [leadId]);

    useEffect(() => {
        const loadStatusEvents = async () => {
            setStatusEventsLoading(true);
            try {
                const data = await leadService.getStatusEvents(leadId);
                setStatusEvents(data);
            } catch (err) {
                console.error("Error cargando eventos de estado del lead", err);
                setStatusEvents([]);
            } finally {
                setStatusEventsLoading(false);
            }
        };
        void loadStatusEvents();
    }, [leadId]);

    const draftIndex = draftStatus ? PIPELINE.indexOf(draftStatus) : -1;
    const currentIndex = currentStatus ? PIPELINE.indexOf(currentStatus) : -1;
    const isConvertedCurrent = currentStatus === "CONVERTED";
    const hasPendingChanges = Boolean(draftStatus && currentStatus && draftStatus !== currentStatus);

    const changeStatus = (status: LeadStatus) => {
        if (currentIndex < 0) return;
        if (isConvertedCurrent) return;
        if (status === "CONVERTED") return;
        const targetIndex = PIPELINE.indexOf(status);
        if (targetIndex < currentIndex) return;
        setDraftStatus(status);
    };

    const moveStatus = (direction: -1 | 1) => {
        if (!lead || draftIndex < 0 || currentIndex < 0) return;
        if (isConvertedCurrent) return;
        let next = draftIndex + direction;
        if (direction === 1 && PIPELINE[next] === "CONVERTED") {
            next += 1;
        }
        if (next < currentIndex || next >= PIPELINE.length) return;
        changeStatus(PIPELINE[next]);
    };

    const saveStatus = () => {
        if (!lead || !draftStatus) return;
        if (currentIndex < 0) return;
        if (isConvertedCurrent) {
            setSaveError("El lead convertido es terminal y no puede cambiar de etapa.");
            return;
        }
        if (PIPELINE.indexOf(draftStatus) < currentIndex) {
            setSaveError("No puedes regresar a una etapa anterior del lead.");
            return;
        }
        if (draftStatus === "CONVERTED") {
            setSaveError("La conversion a cliente es automatica al aceptar una cotizacion.");
            return;
        }

        setIsSavingStatus(true);
        setSaveError(null);

        const saveRequest = leadService.updateStatus(lead.id, draftStatus);

        void saveRequest
            .then((updatedLead) => {
                setLead(updatedLead);
                setDraftStatus(updatedLead.status);
                setShowConfirmSave(false);
                setToast({
                    type: "success",
                    message: "Estado del lead actualizado."
                });
                void leadService.getStatusEvents(updatedLead.id)
                    .then((events) => setStatusEvents(events))
                    .catch((err) => {
                        console.error("Error recargando eventos de estado", err);
                    });
            })
            .catch((err) => {
                console.error("Error guardando estado del lead", err);
                setSaveError("No se pudo guardar el estado del lead.");
            })
            .finally(() => {
                setIsSavingStatus(false);
            });
    };

    const addTask = (event: React.FormEvent) => {
        event.preventDefault();
        if (!taskTitle.trim()) return;

        setTaskError(null);
        void leadService.createTask(leadId, {
            title: taskTitle.trim(),
            dueDate: taskDueDate || null,
            priority: taskPriority
        })
            .then((created) => {
                setTasks((prev) => [created, ...prev]);
                setTaskTitle("");
                setTaskDueDate("");
                setTaskPriority("MEDIUM");
                setToast({ type: "success", message: "Tarea creada correctamente." });
            })
            .catch((err) => {
                console.error("Error creando tarea del lead", err);
                setTaskError("No se pudo crear la tarea.");
                setToast({ type: "error", message: "No se pudo crear la tarea." });
            });
    };

    const toggleTask = (task: LeadTask) => {
        setTaskError(null);
        void leadService.updateTaskDone(leadId, task.id, !task.done)
            .then((updated) => {
                setTasks((prev) => prev.map((item) => item.id === updated.id ? updated : item));
                setToast({
                    type: "success",
                    message: updated.done ? "Tarea marcada como completada." : "Tarea marcada como pendiente."
                });
            })
            .catch((err) => {
                console.error("Error actualizando tarea del lead", err);
                setTaskError("No se pudo actualizar la tarea.");
                setToast({ type: "error", message: "No se pudo actualizar la tarea." });
            });
    };

    const requestDeleteTask = (taskId: number) => {
        setTaskToDeleteId(taskId);
    };

    const confirmDeleteTask = () => {
        if (taskToDeleteId == null) return;

        const taskId = taskToDeleteId;
        setTaskError(null);
        void leadService.deleteTask(leadId, taskId)
            .then(() => {
                setTasks((prev) => prev.filter((task) => task.id !== taskId));
                setToast({ type: "success", message: "Tarea eliminada correctamente." });
            })
            .catch((err) => {
                console.error("Error eliminando tarea del lead", err);
                setTaskError("No se pudo eliminar la tarea.");
                setToast({ type: "error", message: "No se pudo eliminar la tarea." });
            })
            .finally(() => {
                setTaskToDeleteId(null);
            });
    };

    const formatDateOnly = (value: string) => {
        const [year, month, day] = value.split("-");
        if (!year || !month || !day) return value;
        return `${day}/${month}/${year}`;
    };

    const timelineItems = useMemo(() => {
        if (!lead) return [];

        const createdItems = lead.createdAt
            ? [{
                id: `created-${lead.id}`,
                createdAt: lead.createdAt,
                title: "Lead creado",
                subtitle: `${lead.name} ${lead.lastname}`,
                badge: "Creacion"
            }]
            : [];

        const activityItems = activityLogs.map((activity) => ({
            id: `activity-${activity.id}`,
            createdAt: activity.createdAt,
            title: activity.type === "CALL" ? "Llamada registrada" : activity.type === "WHATSAPP" ? "WhatsApp registrado" : "Correo registrado",
            subtitle: activity.comment,
            badge: "Actividad"
        }));

        const statusItems = statusEvents.map((item) => ({
            id: `status-${item.id}`,
            createdAt: item.createdAt,
            title: "Cambio de etapa",
            subtitle: `${STATUS_LABEL[item.fromStatus]} -> ${STATUS_LABEL[item.toStatus]}`,
            badge: "Pipeline"
        }));

        return [...createdItems, ...activityItems, ...statusItems].sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }, [lead, activityLogs, statusEvents]);

    const registerActivity = (event: React.FormEvent) => {
        event.preventDefault();
        if (!lead || !activityComment.trim()) return;

        setActivityError(null);
        void leadService.createActivity(lead.id, {
            type: activityType,
            comment: activityComment.trim()
        })
            .then((created) => {
                setActivityLogs((prev) => [created, ...prev]);
                setActivityComment("");
                setActivityType("CALL");
                setShowActivityModal(false);
            })
            .catch((err) => {
                console.error("Error guardando actividad del lead", err);
                setActivityError("No se pudo guardar la actividad.");
            });
    };

    if (loading) {
        return <div className="p-6 bg-white rounded-xl border border-slate-200 text-slate-500">Cargando detalle del lead...</div>;
    }

    if (loadError || !lead || !currentStatus) {
        return (
            <div className="space-y-4">
                <button
                    onClick={onBack}
                    className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                    <ArrowLeft size={16} />
                    Volver a Leads
                </button>
                <div className="p-6 bg-white rounded-xl border border-slate-200 text-rose-600">
                    {loadError ?? "Lead no encontrado."}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2">
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                    >
                        <ArrowLeft size={16} />
                        Volver a Leads
                    </button>
                    <button
                        onClick={() => onCreateQuote(lead.id)}
                        disabled={currentStatus !== "CONTACTED" && currentStatus !== "QUALIFIED"}
                        className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <FileText size={16} />
                        Crear cotizacion
                    </button>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${STATUS_BADGE[currentStatus]}`}>
                    Etapa actual: {STATUS_LABEL[currentStatus]}
                </span>
            </div>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-6">
                    Pipeline Comercial
                </h3>

                <div className="relative">
                    {/* Línea base */}
                    <div className="absolute top-5 left-0 w-full h-1 bg-slate-200 rounded-full" />

                    {/* Línea progreso */}
                    <div
                        className="absolute top-5 left-0 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-500"
                        style={{
                            width: `${Math.max(0, (draftIndex / (PIPELINE.length - 1)) * 100)}%`,
                        }}
                    />

                    <div className="relative grid grid-cols-5 gap-4">
                        {PIPELINE.map((status, index) => {
                            const isActive = index === draftIndex;
                            const isDone = index < draftIndex;
                            const isCurrentStage = index === currentIndex;
                            const isConvertedStage = status === "CONVERTED";
                            const isBlocked = isConvertedCurrent
                                ? !isCurrentStage
                                : index < currentIndex || (status === "CONVERTED" && !isCurrentStage);

                            return (
                                <button
                                    key={status}
                                    onClick={() => changeStatus(status)}
                                    disabled={isBlocked}
                                    title={isConvertedStage ? "No se puede convertir manualmente. La conversion ocurre al aceptar una cotizacion." : undefined}
                                    className="flex flex-col items-center group disabled:cursor-not-allowed"
                                >
                                    <div
                                        className={`
                w-10 h-10 flex items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300
                ${
                                            isBlocked
                                                ? "bg-slate-100 border-slate-200 text-slate-300"
                                                :
                                            isCurrentStage || isDone
                                                ? "bg-emerald-500 border-emerald-500 text-white shadow-md"
                                                : isActive
                                                    ? "bg-white border-blue-500 text-blue-600 scale-110 shadow-lg"
                                                    : "bg-white border-slate-300 text-slate-400"
                                        }
              `}
                                    >
                                        {isCurrentStage || isDone ? <CheckCircle2 size={18} /> : index + 1}
                                    </div>

                                    <span
                                        className={`
                mt-3 text-xs font-medium transition-colors
                ${
                                            isBlocked
                                                ? "text-slate-400"
                                                :
                                            isCurrentStage || isDone
                                                ? "text-emerald-600"
                                                : isActive
                                                ? "text-blue-600"
                                                : "text-slate-500"
                                        }
              `}
                                    >
              {STATUS_LABEL[status]}
            </span>
                                    {isConvertedStage && (
                                        <span className="mt-1 text-[11px] text-amber-700 opacity-0 group-hover:opacity-100 transition-opacity text-center max-w-[120px]">
                                            No se puede convertir manualmente.
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Botones */}
                <div className="mt-8 flex gap-3">
                    <button
                        onClick={() => moveStatus(-1)}
                        disabled={isConvertedCurrent || draftIndex <= currentIndex}
                        className="px-4 py-2 rounded-xl border border-slate-300 text-sm text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition"
                    >
                        Etapa anterior
                    </button>

                    <button
                        onClick={() => moveStatus(1)}
                        disabled={isConvertedCurrent || draftIndex >= PIPELINE.length - 1}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm disabled:opacity-40 hover:opacity-90 transition shadow-md"
                    >
                        Siguiente etapa
                    </button>

                    <button
                        onClick={() => setShowConfirmSave(true)}
                        disabled={isConvertedCurrent || !hasPendingChanges}
                        className="ml-auto px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm disabled:opacity-40 hover:bg-emerald-700 transition"
                    >
                        Guardar estado
                    </button>
                </div>

                {hasPendingChanges && (
                    <p className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                        Tienes cambios sin guardar: {STATUS_LABEL[currentStatus]} {"->"} {draftStatus ? STATUS_LABEL[draftStatus] : "-"}
                    </p>
                )}
            </section>

            {saveError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg px-4 py-3">
                    {saveError}
                </div>
            )}

            <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 pt-4 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setActiveTab("info")}
                            className={`px-3 py-2 text-sm font-medium rounded-t-lg border-b-2 transition ${
                                activeTab === "info"
                                    ? "text-blue-700 border-blue-600"
                                    : "text-slate-500 border-transparent hover:text-slate-700"
                            }`}
                        >
                            Informacion
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("activity")}
                            className={`px-3 py-2 text-sm font-medium rounded-t-lg border-b-2 transition ${
                                activeTab === "activity"
                                    ? "text-blue-700 border-blue-600"
                                    : "text-slate-500 border-transparent hover:text-slate-700"
                            }`}
                        >
                            Actividad
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("timeline")}
                            className={`px-3 py-2 text-sm font-medium rounded-t-lg border-b-2 transition ${
                                activeTab === "timeline"
                                    ? "text-blue-700 border-blue-600"
                                    : "text-slate-500 border-transparent hover:text-slate-700"
                            }`}
                        >
                            <span className="inline-flex items-center gap-1.5">
                                <History size={14} />
                                Timeline
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("tasks")}
                            className={`px-3 py-2 text-sm font-medium rounded-t-lg border-b-2 transition ${
                                activeTab === "tasks"
                                    ? "text-blue-700 border-blue-600"
                                    : "text-slate-500 border-transparent hover:text-slate-700"
                            }`}
                        >
                            <span className="inline-flex items-center gap-1.5">
                                <ClipboardList size={14} />
                                Tareas
                            </span>
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    {activeTab === "info" && (
                        <div className="space-y-4">
                            <h3 className="text-base font-bold text-slate-800">Informacion Completa del Lead</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                                <div className="space-y-1">
                                    <p className="text-slate-500 flex items-center gap-2"><UserRound size={14} /> Nombre</p>
                                    <p className="font-semibold text-slate-800">{lead.name} {lead.lastname}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500">DNI</p>
                                    <p className="font-semibold text-slate-800">{lead.dni || "N/A"}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500 flex items-center gap-2"><Phone size={14} /> Telefono</p>
                                    <p className="font-semibold text-slate-800">{lead.phone || "N/A"}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500 flex items-center gap-2"><Mail size={14} /> Correo</p>
                                    <p className="font-semibold text-slate-800">{lead.email || "N/A"}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500">Empresa</p>
                                    <p className="font-semibold text-slate-800">{lead.company || "Particular"}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500">Fuente</p>
                                    <p className="font-semibold text-slate-800">{lead.source || "N/A"}</p>
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <p className="text-slate-500 flex items-center gap-2"><MapPin size={14} /> Direccion</p>
                                    <p className="font-semibold text-slate-800">{lead.address || "N/A"}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "activity" && (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="text-base font-bold text-slate-800">Actividad del lead</h3>
                                <button
                                    type="button"
                                    onClick={() => setShowActivityModal(true)}
                                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
                                >
                                    Agregar actividad
                                </button>
                            </div>

                            {activitiesLoading ? (
                                <div className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                                    Cargando actividad...
                                </div>
                            ) : activityLogs.length === 0 ? (
                                <div className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                                    No existe actividad aun.
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {activityLogs.map((item) => (
                                        <article key={item.id} className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                                            <div className="flex items-center justify-between gap-2 mb-1">
                                                <p className="text-xs text-slate-500">
                                                    {new Date(item.createdAt).toLocaleString("es-PE")}
                                                </p>
                                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                                                    {item.type === "CALL" ? "Llamada" : item.type === "WHATSAPP" ? "WhatsApp" : "Correo"}
                                                </span>
                                            </div>
                                            <p className="text-sm text-slate-700">{item.comment}</p>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "timeline" && (
                        <div className="space-y-4">
                            <h3 className="text-base font-bold text-slate-800">Timeline del lead</h3>
                            {statusEventsLoading && !timelineItems.length ? (
                                <div className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                                    Cargando timeline...
                                </div>
                            ) : timelineItems.length === 0 ? (
                                <div className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                                    Aun no hay eventos registrados.
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {timelineItems.map((item) => (
                                        <article key={item.id} className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                                            <div className="flex items-center justify-between gap-2 mb-1">
                                                <p className="text-xs text-slate-500">
                                                    {new Date(item.createdAt).toLocaleString("es-PE")}
                                                </p>
                                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                                                    {item.badge}
                                                </span>
                                            </div>
                                            <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                                            <p className="text-sm text-slate-700">{item.subtitle}</p>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "tasks" && (
                        <div className="space-y-4">
                            <h3 className="text-base font-bold text-slate-800">Tareas de seguimiento</h3>

                            <form onSubmit={addTask} className="grid grid-cols-1 md:grid-cols-12 gap-2">
                                <input
                                    value={taskTitle}
                                    onChange={(e) => setTaskTitle(e.target.value)}
                                    placeholder="Ej: Llamar para validar financiamiento"
                                    className="md:col-span-6 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    type="date"
                                    value={taskDueDate}
                                    onChange={(e) => setTaskDueDate(e.target.value)}
                                    className="md:col-span-3 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <select
                                    value={taskPriority}
                                    onChange={(e) => setTaskPriority(e.target.value as LeadTaskPriority)}
                                    className="md:col-span-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                >
                                    <option value="LOW">Baja</option>
                                    <option value="MEDIUM">Media</option>
                                    <option value="HIGH">Alta</option>
                                </select>
                                <button
                                    type="submit"
                                    disabled={!taskTitle.trim()}
                                    className="md:col-span-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 disabled:opacity-50"
                                >
                                    +
                                </button>
                            </form>

                            {taskError && (
                                <div className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-3">
                                    {taskError}
                                </div>
                            )}

                            {tasksLoading ? (
                                <div className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                                    Cargando tareas...
                                </div>
                            ) : tasks.length === 0 ? (
                                <div className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                                    No hay tareas para este lead.
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {tasks.map((task) => (
                                        <article key={task.id} className="border border-slate-200 rounded-lg p-3 bg-white">
                                            <div className="flex items-start justify-between gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() => toggleTask(task)}
                                                    className="inline-flex items-start gap-2 text-left"
                                                >
                                                    <CheckSquare size={16} className={task.done ? "text-emerald-600 mt-0.5" : "text-slate-400 mt-0.5"} />
                                                    <span>
                                                        <p className={`text-sm font-medium ${task.done ? "line-through text-slate-400" : "text-slate-800"}`}>
                                                            {task.title}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {task.dueDate ? `Vence: ${formatDateOnly(task.dueDate)}` : "Sin fecha"} {" | "}
                                                            Prioridad: {task.priority === "HIGH" ? "Alta" : task.priority === "MEDIUM" ? "Media" : "Baja"}
                                                        </p>
                                                    </span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => requestDeleteTask(task.id)}
                                                    className="p-1.5 rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                                                    aria-label="Eliminar tarea"
                                                    title="Eliminar tarea"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {activityError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg px-4 py-3">
                    {activityError}
                </div>
            )}

            {showConfirmSave && (
                <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4">
                    <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                            <h4 className="text-base font-bold text-slate-800">Confirmar cambio de etapa</h4>
                            <button
                                type="button"
                                onClick={() => setShowConfirmSave(false)}
                                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                                aria-label="Cerrar"
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <div className="px-5 py-4 space-y-3">
                            <p className="text-sm text-slate-700 flex items-start gap-2">
                                <AlertTriangle size={16} className="text-amber-500 mt-0.5" />
                                Se guardara el estado del lead como{" "}
                                <span className="font-semibold">
                                    {draftStatus ? STATUS_LABEL[draftStatus] : "-"}
                                </span>.
                            </p>
                            <div className="flex justify-end gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmSave(false)}
                                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    onClick={saveStatus}
                                    disabled={isSavingStatus}
                                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium"
                                >
                                    {isSavingStatus ? "Guardando..." : "Confirmar y guardar"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showActivityModal && (
                <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4">
                    <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-xl">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                            <h4 className="text-base font-bold text-slate-800">Agregar actividad</h4>
                            <button
                                type="button"
                                onClick={() => setShowActivityModal(false)}
                                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                                aria-label="Cerrar"
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <form onSubmit={registerActivity} className="px-5 py-4 space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Tipo de actividad</label>
                                <select
                                    value={activityType}
                                    onChange={(e) => setActivityType(e.target.value as LeadActivityType)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                                >
                                    <option value="CALL">Llamada</option>
                                    <option value="WHATSAPP">WhatsApp</option>
                                    <option value="EMAIL">Correo</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Comentarios</label>
                                <textarea
                                    value={activityComment}
                                    onChange={(e) => setActivityComment(e.target.value)}
                                    placeholder="Describe la actividad realizada..."
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm h-28 resize-none"
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setShowActivityModal(false)}
                                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={!activityComment.trim()}
                                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium disabled:opacity-50"
                                >
                                    Guardar actividad
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {taskToDeleteId !== null && (
                <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4">
                    <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                            <h4 className="text-base font-bold text-slate-800">Eliminar tarea</h4>
                            <button
                                type="button"
                                onClick={() => setTaskToDeleteId(null)}
                                className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                                aria-label="Cerrar"
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <div className="px-5 py-4 space-y-3">
                            <p className="text-sm text-slate-700 flex items-start gap-2">
                                <AlertTriangle size={16} className="text-rose-500 mt-0.5" />
                                Esta accion eliminara la tarea de forma permanente.
                            </p>
                            <div className="flex justify-end gap-2 pt-1">
                                <button
                                    type="button"
                                    onClick={() => setTaskToDeleteId(null)}
                                    className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    onClick={confirmDeleteTask}
                                    className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {toast && (
                <div className="fixed bottom-4 right-4 z-[60]">
                    <div
                        className={`rounded-lg px-4 py-2 text-sm font-medium shadow-lg border ${
                            toast.type === "success"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-rose-50 text-rose-700 border-rose-200"
                        } transition-all duration-300 ${toastVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
                    >
                        {toast.message}
                    </div>
                </div>
            )}
        </div>
    );
}
