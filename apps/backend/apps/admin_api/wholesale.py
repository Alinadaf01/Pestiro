import django_filters
from rest_framework import serializers
from rest_framework.generics import ListAPIView, RetrieveUpdateAPIView

from apps.wholesale.models import WholesaleRequest

from .activity import AdminActivityLogMixin
from .permissions import require_section


class AdminWholesaleRequestSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()
    status_display = serializers.CharField(source="get_status_display", read_only=True)

    class Meta:
        model = WholesaleRequest
        fields = [
            "id", "full_name", "business_name", "phone", "city", "volume_range", "notes",
            "status", "status_display", "admin_note", "created_at", "updated_at",
        ]
        read_only_fields = ["full_name", "business_name", "phone", "city", "volume_range", "notes", "created_at", "updated_at"]

    def get_id(self, obj: WholesaleRequest) -> str:
        return str(obj.pk)


class AdminWholesaleFilter(django_filters.FilterSet):
    status = django_filters.CharFilter(field_name="status")
    search = django_filters.CharFilter(method="filter_search")

    class Meta:
        model = WholesaleRequest
        fields = []

    def filter_search(self, queryset, name, value):
        from django.db.models import Q

        return queryset.filter(
            Q(full_name__icontains=value) | Q(business_name__icontains=value) | Q(phone__icontains=value) | Q(city__icontains=value)
        )


class AdminWholesaleListView(ListAPIView):
    permission_classes = [require_section("wholesale")]
    serializer_class = AdminWholesaleRequestSerializer
    filterset_class = AdminWholesaleFilter
    queryset = WholesaleRequest.objects.all()


class AdminWholesaleDetailView(AdminActivityLogMixin, RetrieveUpdateAPIView):
    permission_classes = [require_section("wholesale")]
    serializer_class = AdminWholesaleRequestSerializer
    queryset = WholesaleRequest.objects.all()
