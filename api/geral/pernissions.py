from rest_framework.permissions import BasePermission

class AdminPermission(BasePermission):
    def has_permission(self, request, view):
        groups = request.user.groups.all().values("name")
        roles = []
        for role in groups:
            roles.append(role["name"])
        return 'Administrativo' in roles

class PublishPermission(BasePermission):
    def has_permission(self, request, view):
        groups = request.user.groups.all().values("name")
        roles = []
        for role in groups:
            roles.append(role["name"])
        return 'Publicacao' in roles