const TASKS_API = 'https://jsonplaceholder.typicode.com/todos'

function isApiTask(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    Number.isInteger(value.id) &&
    typeof value.title === 'string' &&
    value.title.trim().length > 0 &&
    value.title.length <= 240 &&
    typeof value.completed === 'boolean' &&
    Number.isInteger(value.userId)
  )
}

async function requestTasksApi(path, { method = 'GET', body, signal } = {}) {
  const response = await fetch(`${TASKS_API}${path}`, {
    method,
    credentials: 'omit',
    mode: 'cors',
    referrerPolicy: 'no-referrer',
    signal,
    ...(body
      ? {
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      : {}),
  })

  if (!response.ok) {
    throw new Error(`Tasks API returned ${response.status}.`)
  }

  if (response.status === 204) {
    return null
  }

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    throw new Error('Tasks API did not return JSON.')
  }

  return response.json()
}

export async function getTasks({ signal } = {}) {
  const data = await requestTasksApi('?_limit=12', { signal })
  if (!Array.isArray(data)) {
    throw new Error('Tasks API returned an invalid response.')
  }

  const tasks = data.slice(0, 12).filter(isApiTask)
  if (tasks.length === 0) {
    throw new Error('Tasks API returned no valid tasks.')
  }

  return tasks
}

export async function createTask(title) {
  const task = await requestTasksApi('', {
    method: 'POST',
    body: { title, completed: false, userId: 1 },
  })

  if (!isApiTask(task)) {
    throw new Error('Tasks API returned an invalid task after creating it.')
  }

  return task
}

export async function updateTask(task) {
  const apiId = task.apiId ?? task.id
  const updatedTask = await requestTasksApi(`/${apiId}`, {
    method: 'PUT',
    body: {
      id: apiId,
      title: task.title,
      completed: task.completed,
      userId: task.userId,
    },
  })

  if (!isApiTask(updatedTask)) {
    throw new Error('Tasks API returned an invalid task after updating it.')
  }

  return updatedTask
}

export async function deleteTask(taskId) {
  await requestTasksApi(`/${taskId}`, { method: 'DELETE' })
}
