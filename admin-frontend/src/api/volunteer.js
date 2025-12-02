import request from '@/utils/request'

export const getVolunteerActivities = (params) => {
    return request({
        url: '/volunteers/activities',
        method: 'get',
        params
    })
}

export const getVolunteerActivity = (id) => {
    return request({
        url: `/volunteers/activities/${id}`,
        method: 'get'
    })
}

export const createVolunteerActivity = (data) => {
    return request({
        url: '/volunteers/activities',
        method: 'post',
        data
    })
}

export const updateVolunteerActivity = (id, data) => {
    return request({
        url: `/volunteers/activities/${id}`,
        method: 'put',
        data
    })
}

export const deleteVolunteerActivity = (id) => {
    return request({
        url: `/volunteers/activities/${id}`,
        method: 'delete'
    })
}
