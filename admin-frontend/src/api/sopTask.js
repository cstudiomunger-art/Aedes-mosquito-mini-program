import request from '@/utils/request'

export const getSopTasks = (params) => {
    return request({
        url: '/sop-tasks',
        method: 'get',
        params
    })
}

export const getSopTask = (id) => {
    return request({
        url: `/sop-tasks/${id}`,
        method: 'get'
    })
}

export const createSopTask = (data) => {
    return request({
        url: '/sop-tasks',
        method: 'post',
        data
    })
}

export const updateSopTask = (id, data) => {
    return request({
        url: `/sop-tasks/${id}`,
        method: 'put',
        data
    })
}

export const deleteSopTask = (id) => {
    return request({
        url: `/sop-tasks/${id}`,
        method: 'delete'
    })
}
