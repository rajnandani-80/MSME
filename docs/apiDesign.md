# APIs

# Auth
- POST:    /auth/login 
- POST:    /auth/refresh-token
- POST:    /auth/logout
- POST:    /auth/set-password

# Invite
- GET:     /invite/:token

# Super-Admin
- POST:    /super-admin/  
- GET:     /super-admin/
- GET:     /super-admin/:id
- DELETE:  /super-admin/:id
- POST:    /super-admin/:id/admin
- GET:     /super-admin/analytics

# Organization
- GET:     /organization/:id
- PATCH:   /organization/:id/settings

# Deparment
- POST:    /department
- GET:     /department
- PATCH:   /department/:id
- DELETE:  /department/:id

# Category
- POST:    /category
- GET:     /category
- PATCH:   /category/:id
- DELETE:  /category/:id

# Unit
- POST:    /unit
- GET:     /unit
- PATCH:   /unit/:id
- DELETE:  /unit/:id

# Approval Rule
- POST:    /approval-rule
- GET:     /approval-rule
- PATCH:   /approval-rule/:id
- DELETE:  /approval-rule/:id


